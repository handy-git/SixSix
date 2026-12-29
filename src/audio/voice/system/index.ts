import type { VoiceClip } from '../types'

import dragBack from './common-drag-back.mp3'
import stroke2Heng from './common-stroke-2-heng.mp3'
import stroke2Hengpie from './common-stroke-2-hengpie.mp3'
import stroke2Hengzhe from './common-stroke-2-hengzhe.mp3'
import stroke2Hengzhegou from './common-stroke-2-hengzhegou.mp3'
import stroke2Na from './common-stroke-2-na.mp3'
import stroke2Pie from './common-stroke-2-pie.mp3'
import stroke2Piezhe from './common-stroke-2-piezhe.mp3'
import stroke2Shu from './common-stroke-2-shu.mp3'
import stroke2Shuzhe from './common-stroke-2-shuzhe.mp3'
import stroke3Dian from './common-stroke-3-dian.mp3'
import stroke3Heng from './common-stroke-3-heng.mp3'
import stroke3Hengzhegou from './common-stroke-3-hengzhegou.mp3'
import stroke3Na from './common-stroke-3-na.mp3'
import stroke3Pie from './common-stroke-3-pie.mp3'
import stroke3Shu from './common-stroke-3-shu.mp3'
import stroke4Heng from './common-stroke-4-heng.mp3'
import stroke4Na from './common-stroke-4-na.mp3'
import stroke4Pie from './common-stroke-4-pie.mp3'
import stroke4Shu from './common-stroke-4-shu.mp3'
import stroke5Dian from './common-stroke-5-dian.mp3'
import stroke5Heng from './common-stroke-5-heng.mp3'
import stroke6Dian from './common-stroke-6-dian.mp3'
import stroke6Pie from './common-stroke-6-pie.mp3'
import stroke6Shu from './common-stroke-6-shu.mp3'
import stroke7Dian from './common-stroke-7-dian.mp3'
import stroke7Heng from './common-stroke-7-heng.mp3'
import stroke8Dian from './common-stroke-8-dian.mp3'
import stroke8Shu from './common-stroke-8-shu.mp3'
import success from './common-success.mp3'
import wrong from './common-wrong.mp3'

/** 跨字包共用的系统语音与通用笔画播报 */
export const systemVoiceClips: VoiceClip[] = [
  {
    id: 'common-drag-back',
    src: dragBack,
    texts: ['把字拖回原位。'],
  },
  {
    id: 'common-success',
    src: success,
    texts: ['都读对啦！', '读得真好！'],
  },
  {
    id: 'common-wrong',
    src: wrong,
    texts: ['答错了。', '答错了'],
  },
  { id: 'common-stroke-2-shu', src: stroke2Shu, texts: ['第二笔，竖'] },
  { id: 'common-stroke-3-shu', src: stroke3Shu, texts: ['第三笔，竖'] },
  { id: 'common-stroke-4-heng', src: stroke4Heng, texts: ['第四笔，横'] },
  { id: 'common-stroke-5-dian', src: stroke5Dian, texts: ['第五笔，点'] },
  { id: 'common-stroke-6-pie', src: stroke6Pie, texts: ['第六笔，撇'] },
  { id: 'common-stroke-7-heng', src: stroke7Heng, texts: ['第七笔，横'] },
  { id: 'common-stroke-8-shu', src: stroke8Shu, texts: ['第八笔，竖'] },
  { id: 'common-stroke-2-hengpie', src: stroke2Hengpie, texts: ['第二笔，横撇'] },
  { id: 'common-stroke-3-pie', src: stroke3Pie, texts: ['第三笔，撇'] },
  { id: 'common-stroke-4-na', src: stroke4Na, texts: ['第四笔，捺'] },
  { id: 'common-stroke-2-shuzhe', src: stroke2Shuzhe, texts: ['第二笔，竖折'] },
  { id: 'common-stroke-2-heng', src: stroke2Heng, texts: ['第二笔，横'] },
  { id: 'common-stroke-3-heng', src: stroke3Heng, texts: ['第三笔，横'] },
  { id: 'common-stroke-2-na', src: stroke2Na, texts: ['第二笔，捺'] },
  { id: 'common-stroke-2-pie', src: stroke2Pie, texts: ['第二笔，撇'] },
  { id: 'common-stroke-3-na', src: stroke3Na, texts: ['第三笔，捺'] },
  { id: 'common-stroke-3-dian', src: stroke3Dian, texts: ['第三笔，点'] },
  { id: 'common-stroke-3-hengzhegou', src: stroke3Hengzhegou, texts: ['第三笔，横折钩'] },
  { id: 'common-stroke-4-shu', src: stroke4Shu, texts: ['第四笔，竖'] },
  { id: 'common-stroke-6-dian', src: stroke6Dian, texts: ['第六笔，点'] },
  { id: 'common-stroke-7-dian', src: stroke7Dian, texts: ['第七笔，点'] },
  { id: 'common-stroke-8-dian', src: stroke8Dian, texts: ['第八笔，点'] },
  { id: 'common-stroke-2-piezhe', src: stroke2Piezhe, texts: ['第二笔，撇折'] },
  { id: 'common-stroke-4-pie', src: stroke4Pie, texts: ['第四笔，撇'] },
  { id: 'common-stroke-2-hengzhegou', src: stroke2Hengzhegou, texts: ['第二笔，横折钩'] },
  { id: 'common-stroke-2-hengzhe', src: stroke2Hengzhe, texts: ['第二笔，横折'] },
  { id: 'common-stroke-5-heng', src: stroke5Heng, texts: ['第五笔，横'] },
  { id: 'common-stroke-6-shu', src: stroke6Shu, texts: ['第六笔，竖'] },
]