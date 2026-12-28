/**
 * 字包顺序表（唯一维护入口）：选字页和关卡按这里的先后顺序排。
 * 为了 Git 好合并：
 * - 一行只写一个 id，新字包加在最后一行，不要合并成一行写；
 * - 调顺序只移动对应那一行；
 * - 没写进来的字包排在最后（按 id 字母序），不会报错；写错或重复的 id 由测试拦下。
 */
// prettier-ignore
export const LESSON_ORDER: readonly string[] = [
  'water',
  'apple',
]
