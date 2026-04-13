import type { WheelSegment } from '@/types/wheel'
import { SEGMENT_ANGLE } from '@/lib/wheel-config'

export interface SpinResult {
  segment: WheelSegment
  totalRotation: number
}

/**
 * 計算轉盤旋轉結果
 * - 隨機選取一個扇形
 * - 計算總旋轉角度（2-5 圈 + 目標扇形中心角度）
 */
export function calculateSpinResult(segments: WheelSegment[]): SpinResult {
  const selectedIndex = Math.floor(Math.random() * segments.length)
  const segment = segments[selectedIndex]

  // 基礎旋轉：2-5 圈（720-1800 度）
  const baseRotation = (2 + Math.random() * 3) * 360

  // 目標扇形中心角度（從頂部指針的位置計算）
  // 扇形從頂部開始，index 0 在 0-60 度，其中心在 30 度
  // 指針指向頂部（0 度），所以需要旋轉到讓目標扇形中心對齊頂部
  const targetAngle = selectedIndex * SEGMENT_ANGLE + SEGMENT_ANGLE / 2

  const totalRotation = Math.round(baseRotation + targetAngle)

  return { segment, totalRotation }
}
