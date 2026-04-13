'use client'

import { useState } from 'react'
import type { WheelSegment, SpinStatus } from '@/types/wheel'
import { WHEEL_SEGMENTS } from '@/lib/wheel-config'
import { calculateSpinResult } from '@/lib/spin-logic'
import { hasSpunToday, recordSpin, getTodaySpinResult, getNextSpinTime } from '@/lib/spin-storage'
import { WheelSpinner } from '@/components/WheelSpinner'
import { ResultModal } from '@/components/ResultModal'
import { AlreadySpunBanner } from '@/components/AlreadySpunBanner'

export default function HomeClient() {
  // ssr: false 確保此元件只在瀏覽器執行，可安全讀取 localStorage 作為初始狀態
  const [status, setStatus] = useState<SpinStatus>(() => {
    if (hasSpunToday()) return 'already_spun'
    return 'idle'
  })
  const [rotation, setRotation] = useState(0)
  const [result, setResult] = useState<WheelSegment | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [todayResult, setTodayResult] = useState<WheelSegment | null>(() => {
    const resultId = getTodaySpinResult()
    return resultId ? (WHEEL_SEGMENTS.find((s) => s.id === resultId) ?? null) : null
  })

  const handleSpin = () => {
    if (status !== 'idle') return

    setStatus('spinning')
    const spinResult = calculateSpinResult(WHEEL_SEGMENTS)
    setRotation((prev) => prev + spinResult.totalRotation)

    // 動畫結束後（3 秒）顯示結果
    setTimeout(() => {
      setResult(spinResult.segment)
      recordSpin(spinResult.segment.id)
      setTodayResult(spinResult.segment)
      setShowModal(true)
      setStatus('done')
    }, 3100)
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setStatus('already_spun')
  }

  const isDisabled = status !== 'idle'
  const buttonLabel =
    status === 'spinning'
      ? '轉動中...'
      : status === 'already_spun' || status === 'done'
        ? '明日再來'
        : '轉動！'

  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-4 py-8">
      <h1 className="text-3xl font-black text-purple-700 mb-2 tracking-wide">
        每日幸運轉盤
      </h1>
      <p className="text-gray-400 text-sm mb-8">每天轉動一次，看看今天的幸運獎項！</p>

      <WheelSpinner
        segments={WHEEL_SEGMENTS}
        rotation={rotation}
        isSpinning={status === 'spinning'}
        onSpinClick={handleSpin}
        disabled={isDisabled}
        buttonLabel={buttonLabel}
      />

      {status === 'already_spun' && todayResult && (
        <AlreadySpunBanner
          lastResult={todayResult}
          nextSpinTime={getNextSpinTime()}
        />
      )}

      <ResultModal
        isOpen={showModal}
        result={result}
        onClose={handleCloseModal}
      />
    </main>
  )
}
