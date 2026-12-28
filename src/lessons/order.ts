/**
 * 字包顺序表（唯一维护入口）：选字页和关卡按这里的先后排序。
 * - 新增字包后，把它的目录 id（= content.id）写到想要的位置；
 * - 没写进来的字包排在最后，按 id 字母序，不会报错；
 * - 写错或重复的 id 会被测试拦下。
 */
export const LESSON_ORDER: readonly string[] = ['apple', 'water']
