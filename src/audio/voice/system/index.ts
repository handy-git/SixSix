import type { VoiceClip } from '../types'

import dragBack from './common-drag-back.wav'
import success from './common-success.wav'
import wrong from './common-wrong.wav'

/** 跨字包共用的系统语音 */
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
]
