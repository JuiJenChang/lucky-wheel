'use client'

import { useEffect, useState } from 'react'
import type { WheelSegment } from '@/types/wheel'

interface AlreadySpunBannerProps {
  lastResult: WheelSegment
  nextSpinTime: Date
}

// 計算距下次可轉動的剩餘時間字串
function getRemainingTime(nextSpinTime: Date): string {
  const now = new Date()
  const diff = nextSpinTime.getTime() - now.getTime()
  if (diff <= 0) return '00:00:00'

  const hours = Math.floor(diff / 3600000)
  const minutes = Math.floor((diff % 3600000) / 60000)
  const seconds = Math.floor((diff % 60000) / 1000)

  return [
    String(hours).padStart(2, '0'),
    String(minutes).padStart(2, '0'),
    String(seconds).padStart(2, '0'),
  ].join(':')
}

export function AlreadySpunBanner({ lastResult, nextSpinTime }: AlreadySpunBannerProps) {
  const [remaining, setRemaining] = useState(() => getRemainingTime(nextSpinTime))

  useEffect(() => {
    const timer = setInterval(() => {
      setRemaining(getRemainingTime(nextSpinTime))
    }, 1000)
    return () => clearInterval(timer)
  }, [nextSpinTime])

  return (
    <div className="mt-6 p-4 bg-white rounded-2xl shadow-md border border-purple-100 text-center max-w-[440px] mx-auto">
      <p className="text-gray-500 text-sm mb-1">今日已獲得獎項</p>
      <p className="text-xl font-bold" style={{ color: lastResult.color }}>
        {lastResult.label}
      </p>
      <p className="text-gray-400 text-sm mt-1">{lastResult.description}</p>
      <div className="mt-3 pt-3 border-t border-gray-100">
        <p className="text-gray-400 text-xs mb-1">距下次可轉動</p>
        <p className="text-2xl font-mono font-bold text-purple-500">{remaining}</p>
      </div>
    </div>
  )
}
