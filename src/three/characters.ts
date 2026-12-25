import { useGLTF } from '@react-three/drei'

export interface CharacterOption {
  id: string
  name: string
  tag: string
  model: string
  /** 是否有骨骼与动画（KayKit 角色为 true，动物模型为 false） */
  rigged: boolean
  /** 模型正面相对局部坐标需要转的角度（模型本身朝 -Z 时取 PI） */
  baseRotY: number
  /** 默认身高（世界单位，相对模型脚底） */
  defaultHeight: number
  thumb: string
}

/** 可切换角色列表：默认按流程图用绿围巾小狐狸，其余在「设置 → 人物设置」里切换 */
export const CHARACTERS: CharacterOption[] = [
  {
    id: 'fox',
    name: '小狐狸',
    tag: '绿围巾向导',
    model: '/models/fox.glb',
    rigged: false,
    baseRotY: Math.PI,
    defaultHeight: 2.35,
    thumb: '/characters/fox.png',
  },
  {
    id: 'rogue',
    name: '绿衣小男孩',
    tag: 'KayKit 小伙伴',
    model: '/models/rogue.glb',
    rigged: true,
    baseRotY: 0,
    defaultHeight: 2.35,
    thumb: '/characters/rogue.png',
  },
  {
    id: 'mage',
    name: '紫帽小法师',
    tag: 'KayKit 小伙伴',
    model: '/models/mage.glb',
    rigged: true,
    baseRotY: 0,
    defaultHeight: 2.35,
    thumb: '/characters/mage.png',
  },
  {
    id: 'knight',
    name: '金发小骑士',
    tag: 'KayKit 小伙伴',
    model: '/models/knight.glb',
    rigged: true,
    baseRotY: 0,
    defaultHeight: 2.35,
    thumb: '/characters/knight.png',
  },
  {
    id: 'shiba',
    name: '柴犬小狗',
    tag: '森林萌友',
    model: '/models/shiba.glb',
    rigged: false,
    baseRotY: 0,
    defaultHeight: 1.95,
    thumb: '/characters/shiba.png',
  },
  {
    id: 'pug',
    name: '奶黄小奶狗',
    tag: '森林萌友',
    model: '/models/pug.glb',
    rigged: false,
    baseRotY: 0,
    defaultHeight: 1.85,
    thumb: '/characters/pug.png',
  },
]

export const DEFAULT_CHARACTER_ID = 'fox'

export function getCharacterOption(id: string): CharacterOption {
  return CHARACTERS.find((c) => c.id === id) ?? CHARACTERS[0]!
}

/** 预加载全部角色模型，设置里切换时不用等 */
export function preloadCharacters(): void {
  for (const c of CHARACTERS) useGLTF.preload(c.model, false)
}
