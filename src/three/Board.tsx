import { useMemo, type ReactNode } from 'react'
import { RoundedBox } from '@react-three/drei'
import { palette } from './palette'
import { toonGradient } from './toon'

const LINE = 0.006
const INSET = 0.055

/** 田字格：一圈外框加中间的虚线十字。凡是字出现的地方都衬着它 */
function TianziGrid({ size }: { size: number }) {
  const bars = useMemo(() => {
    const inner = size * (1 - INSET * 2)
    const half = inner / 2
    const slot = inner / 14
    const dash = slot * 0.62
    const t = size * LINE
    const list: Array<{ position: [number, number, number]; args: [number, number, number] }> = [
      { position: [0, half, 0], args: [inner + t, t, 0.008] },
      { position: [0, -half, 0], args: [inner + t, t, 0.008] },
      { position: [half, 0, 0], args: [t, inner + t, 0.008] },
      { position: [-half, 0, 0], args: [t, inner + t, 0.008] },
    ]
    for (let k = 0; k < 7; k++) {
      const offset = -half + slot * (k + 0.5)
      list.push({ position: [offset, 0, 0], args: [dash, t, 0.008] })
      list.push({ position: [0, offset, 0], args: [t, dash, 0.008] })
    }
    return list
  }, [size])

  return (
    <>
      {bars.map((bar, i) => (
        <mesh key={i} position={bar.position}>
          <boxGeometry args={bar.args} />
          <meshToonMaterial color={palette.grid} />
        </mesh>
      ))}
    </>
  )
}

interface BoardProps {
  /** 纸面边长 */
  size: number
  /** 两条腿的长度，不传就不画腿 */
  legLength?: number
  /** 字摆放的深度（相对纸面） */
  children?: ReactNode
}

/** 一块立在草地上的田字格木牌 */
export function Board({ size, legLength = 0, children }: BoardProps) {
  const frame = size * 1.09
  const gradientMap = toonGradient()
  return (
    <group>
      {legLength > 0 &&
        [-1, 1].map((side) => (
          <mesh key={side} position={[side * frame * 0.33, -size / 2 - legLength / 2 + 0.05, -0.24]}>
            <boxGeometry args={[size * 0.045, legLength, size * 0.045]} />
            <meshToonMaterial color={palette.stoneDark} gradientMap={gradientMap} />
          </mesh>
        ))}
      <RoundedBox args={[frame, frame, size * 0.06]} radius={size * 0.035} smoothness={3} position-z={-size * 0.045}>
        <meshToonMaterial color={palette.stone} gradientMap={gradientMap} />
      </RoundedBox>
      <RoundedBox args={[size, size, size * 0.02]} radius={size * 0.02} smoothness={3} position-z={0}>
        <meshToonMaterial color={palette.paper} gradientMap={gradientMap} />
      </RoundedBox>
      <group position-z={size * 0.01 + 0.004}>
        <TianziGrid size={size} />
      </group>
      <group position-z={size * 0.01}>{children}</group>
    </group>
  )
}
