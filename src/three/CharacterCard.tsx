import { RoundedBox } from '@react-three/drei'
import type { ThreeEvent } from '@react-three/fiber'
import type { HanziStrokeData } from '@/content/types'
import { HanziMesh } from './HanziMesh'
import { palette } from './palette'
import { toonGradient } from './toon'

interface CharacterCardProps {
  hanzi: HanziStrokeData
  /** 木牌边长 */
  width: number
  onPick?: () => void
}

/** 练习环节里一块写着字的字牌；热区比字牌大一圈，手指好点中 */
export function CharacterCard({ hanzi, width, onPick }: CharacterCardProps) {
  const pick = (event: ThreeEvent<PointerEvent>): void => {
    event.stopPropagation()
    onPick?.()
  }
  const gradientMap = toonGradient()
  return (
    <group>
      <RoundedBox args={[width, width, width * 0.05]} radius={width * 0.08} smoothness={3} position-z={-width * 0.04}>
        <meshToonMaterial color={palette.stone} gradientMap={gradientMap} />
      </RoundedBox>
      <RoundedBox args={[width * 0.9, width * 0.9, width * 0.015]} radius={width * 0.035} smoothness={3} position-z={0}>
        <meshToonMaterial color={palette.stoneFace} gradientMap={gradientMap} />
      </RoundedBox>
      <HanziMesh hanzi={hanzi} scale={width * 0.78} position-z={width * 0.02} />
      <mesh position-z={width * 0.08} onPointerDown={pick}>
        <boxGeometry args={[width * 1.3, width * 1.3, width * 0.2]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  )
}
