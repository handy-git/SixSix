// animal-island-ui 的样式入口只导出 CSS，没有类型声明
declare module 'animal-island-ui/style'

declare module '*.wav' {
  const src: string
  export default src
}
