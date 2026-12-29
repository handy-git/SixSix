import type { CSSProperties } from 'react'
import { DoorLeaf } from './DoorLeaf'
import { Friend } from './Friend'

interface PlayDoorProps {
  /** 门打开的进度 0（关）– 1（全开） */
  open: number
  /** 玩环节是否已完成 */
  done: boolean
  /** 敲门瞬间门板晃动一次 */
  rattle: boolean
  /** 敲一下门 */
  onKnock: () => void
}

/** 玩环节的小木门总成：门框 + 门后朋友 + 可开合门板，开门进度由 CSS 变量驱动 */
export function PlayDoor({ open, done, rattle, onKnock }: PlayDoorProps) {
  return (
    <div className="ss-door-play-door" style={{ '--door-open': open } as CSSProperties}>
      <div className="ss-door-play-frame" aria-hidden>
        <div className="ss-door-play-interior">
          <Friend pose={done ? 'happy' : 'peek'} className="ss-door-play-friend-back" />
        </div>
      </div>
      <button
        type="button"
        className={`ss-door-play-leaf${rattle ? ' ss-door-play-leaf--knock' : ''}`}
        disabled={done}
        onClick={onKnock}
        aria-label="敲小木门，打开门找朋友"
      >
        <DoorLeaf />
      </button>
      {done && <Friend pose="happy" className="ss-door-play-friend-front" />}
    </div>
  )
}
