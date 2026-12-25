import { hanziFileName, type Curriculum, type HanziStrokeData, type LoadedLesson } from './types'
import { assertCurriculum, assertHanzi, assertLesson, assertLessonMatchesHanzi } from './validate'

/** 按需读取 public/content 下的内容文件，并缓存结果 */
export class ContentRepository {
  private cache = new Map<string, Promise<unknown>>()

  constructor(
    // fetch 必须绑定在 window 上调用，否则会报 Illegal invocation
    private readonly fetchImpl: typeof fetch = (input, init) => globalThis.fetch(input, init),
    private readonly base = `${import.meta.env.BASE_URL}content`,
  ) {}

  curriculum(): Promise<Curriculum> {
    return this.cached('curriculum.json', async () => assertCurriculum(await this.json('curriculum.json')))
  }

  lesson(id: string): Promise<LoadedLesson> {
    return this.cached(`lesson:${id}`, async () => {
      const content = assertLesson(await this.json(`lessons/${id}.json`))
      const hanzi = await this.hanzi(content.char)
      assertLessonMatchesHanzi(content, hanzi)
      return { content, hanzi }
    })
  }

  hanzi(char: string): Promise<HanziStrokeData> {
    return this.cached(`hanzi:${char}`, async () =>
      assertHanzi(await this.json(`hanzi/${hanziFileName(char)}`), char),
    )
  }

  private async json(path: string): Promise<unknown> {
    const res = await this.fetchImpl(`${this.base}/${path}`)
    if (!res.ok) throw new Error(`读取内容失败 ${path}: HTTP ${res.status}`)
    return res.json()
  }

  private cached<T>(key: string, load: () => Promise<T>): Promise<T> {
    let pending = this.cache.get(key)
    if (!pending) {
      pending = load()
      this.cache.set(key, pending)
      // 失败的请求不缓存，下次重试
      pending.catch(() => this.cache.delete(key))
    }
    return pending as Promise<T>
  }
}

export const contentRepository = new ContentRepository()
