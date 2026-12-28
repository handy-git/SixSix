-- 学习进度云同步：用户 + 学习进度两张表。
-- 幂等：每次部署都会重新执行本文件。
-- 前端不直连数据库，所有读写都走 cloud-functions/api 下的云函数（使用 SIX_SECRET_KEY 的 service_role 身份）。

create table if not exists public.users (
  id              bigint generated always as identity primary key,
  username        varchar(32) unique,        -- 为空 = 进站自动分配的默认用户；设置账号密码后写入（统一转小写）
  password_salt   varchar(32),               -- 16 字节随机盐（hex）；默认用户为空
  password_hash   varchar(128),              -- scrypt 派生结果（hex），绝不存明文密码；默认用户为空
  token_hash      char(64) not null unique,  -- 当前登录令牌的 sha256（hex），库里不存明文令牌
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  constraint users_account_ck check (
    (username is null) = (password_hash is null)
    and (password_hash is null) = (password_salt is null)
  ),
  constraint users_username_format_ck check (
    username is null
    or (username = lower(username) and char_length(username) between 3 and 20)
  ),
  constraint users_password_format_ck check (
    (password_salt is null or char_length(password_salt) = 32)
    and (password_hash is null or char_length(password_hash) = 128)
  ),
  constraint users_token_hash_format_ck check (token_hash ~ '^[0-9a-f]{64}$')
);

comment on table public.users is '用户账号：进站默认用户与设置过账号密码的用户共用一行，升级账号不迁移进度';
comment on column public.users.username is '登录账号名，3–20 位小写字母/数字/下划线/中文；为空表示默认匿名用户';
comment on column public.users.password_salt is '密码盐（16 字节随机数的 hex），匿名用户为空';
comment on column public.users.password_hash is 'scrypt 密码哈希（64 字节派生的 hex），匿名用户为空';
comment on column public.users.token_hash is '当前会话令牌的 SHA-256（hex）；重新登录会替换，使旧设备令牌失效';

create table if not exists public.lesson_progress (
  user_id     bigint      not null references public.users(id) on delete cascade,
  lesson_id   varchar(32) not null,          -- 字包目录 id：apple / water / …
  stars       smallint    not null check (stars between 0 and 3),
  updated_at  timestamptz not null default now(),
  constraint lesson_progress_pkey primary key (user_id, lesson_id),
  constraint lesson_progress_lesson_id_ck check (lesson_id ~ '^[a-z0-9-]+$')
);

comment on table public.lesson_progress is '学习进度：每个用户每个字一行，只存 1–3 星；同步规则为同一关取较大星星数';
comment on column public.lesson_progress.lesson_id is '字包目录 id，与 src/lessons/<id> 的 content.id 一致';
comment on column public.lesson_progress.stars is '星星数 1–3；没玩过的不存记录';

-- 两张表不对 anon / authenticated 授权，并开启 RLS：浏览器拿着 publishable key 也读写不到任何行。
alter table public.users enable row level security;
alter table public.lesson_progress enable row level security;

-- 进度合并：把前端传入的 [{ lesson_id, stars }] 按「每关取较大星星数」写入，再返回该用户的整份进度。
-- security invoker（默认）：用 secret key 的 service_role 调用可正常读写；用 publishable key 调用会因表无权限而失败。
create or replace function public.sync_lesson_progress(p_user_id bigint, p_items jsonb)
returns table (lesson_id varchar(32), stars smallint)
language plpgsql
set search_path = public
as $$
#variable_conflict use_column
begin
  if p_items is null or jsonb_typeof(p_items) <> 'array' then
    raise exception 'p_items must be a JSON array' using errcode = '22023';
  end if;

  insert into public.lesson_progress (user_id, lesson_id, stars)
  select p_user_id, item ->> 'lesson_id', max((item ->> 'stars')::smallint)
  from jsonb_array_elements(p_items) as item
  where (item ->> 'stars') ~ '^[1-3]$'
  group by item ->> 'lesson_id'
  on conflict on constraint lesson_progress_pkey do update
    set stars = greatest(lesson_progress.stars, excluded.stars),
        updated_at = now()
    where excluded.stars > lesson_progress.stars;

  return query
    select lp.lesson_id, lp.stars
    from public.lesson_progress lp
    where lp.user_id = p_user_id
    order by lp.lesson_id;
end;
$$;