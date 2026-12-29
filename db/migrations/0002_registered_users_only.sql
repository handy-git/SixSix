-- 只保留明确注册成功的账号：未注册用户不写入数据库。
-- 幂等：每次部署都会重新执行本文件。

-- 清理历史匿名用户及其进度（lesson_progress 通过外键 on delete cascade 一并删除）
delete from public.users
where username is null or password_salt is null or password_hash is null;

-- 收紧字段约束：账号、密码盐、密码哈希都必须存在（重复 SET NOT NULL 是幂等的）
alter table public.users alter column username set not null;
alter table public.users alter column password_salt set not null;
alter table public.users alter column password_hash set not null;

alter table public.users drop constraint if exists users_account_ck;
alter table public.users add constraint users_account_ck check (
  username is not null and password_salt is not null and password_hash is not null
);

comment on table public.users is '已注册用户账号：只有明确设置账号密码的用户才写入，用于同步学习进度';
comment on column public.users.username is '登录账号名，3–20 位小写字母/数字/下划线/中文，唯一';
comment on column public.users.password_salt is '密码盐（16 字节随机数的 hex）';
comment on column public.users.password_hash is 'scrypt 密码哈希（64 字节派生的 hex）';
