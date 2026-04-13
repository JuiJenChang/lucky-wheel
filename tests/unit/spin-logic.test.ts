import { describe, it, expect } from 'vitest'
import { calculateSpinResult } from '@/lib/spin-logic'
import { WHEEL_SEGMENTS } from '@/lib/wheel-config'

describe('calculateSpinResult', () => {
  it('結果必落在六格扇形之一', () => {
    const result = calculateSpinResult(WHEEL_SEGMENTS)
    const validIds = WHEEL_SEGMENTS.map((s) => s.id)
    expect(validIds).toContain(result.segment.id)
  })

  it('旋轉總角度至少 720 度（2 圈）', () => {
    const result = calculateSpinResult(WHEEL_SEGMENTS)
    expect(result.totalRotation).toBeGreaterThanOrEqual(720)
  })

  it('旋轉總角度不超過 2160 度（6 圈）', () => {
    const result = calculateSpinResult(WHEEL_SEGMENTS)
    expect(result.totalRotation).toBeLessThanOrEqual(2160)
  })

  it('多次呼叫均回傳有效扇形', () => {
    const validIds = WHEEL_SEGMENTS.map((s) => s.id)
    for (let i = 0; i < 20; i++) {
      const result = calculateSpinResult(WHEEL_SEGMENTS)
      expect(validIds).toContain(result.segment.id)
    }
  })

  it('回傳物件包含 segment 與 totalRotation 欄位', () => {
    const result = calculateSpinResult(WHEEL_SEGMENTS)
    expect(result).toHaveProperty('segment')
    expect(result).toHaveProperty('totalRotation')
  })
})
