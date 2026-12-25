/** 画面用到的颜色。HUD 一律走 animal-island-ui 的 --animal-* 变量，这里只管 3D 场景 */
export const palette = {
  skyTop: '#8fd0ea',
  skyHorizon: '#eef8ef',
  sea: '#7ccfd6',
  seaDeep: '#5fbfc9',
  grass: '#8fd06a',
  grassDark: '#79be58',
  cliff: '#e4c690',
  cliffDark: '#cfad77',
  beach: '#f3e0b0',
  wood: '#c99a66',
  woodDark: '#a97b4c',
  paper: '#fdf8e8',
  grid: '#d9caa6',
  /** 写好的笔画 */
  ink: '#4a3b2c',
  /** 还没写的底稿 */
  guide: '#ebe1c9',
  /** 起笔点：和 HUD 的强调色是同一个薄荷绿 */
  accent: '#19c8b9',
  coral: '#e8704f',
  mint: '#37b9a7',
  star: '#f5c31c',
  white: '#ffffff',
  cloud: '#ffffff',
  trunk: '#9c6b4a',
  leaf: '#6dbb5e',
  leafLight: '#8ad074',
} as const
