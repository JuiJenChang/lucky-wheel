'use client'

import type { WheelSegment } from '@/types/wheel'
import { SpinButton } from '@/components/SpinButton'

interface WheelSpinnerProps {
  segments: WheelSegment[]
  rotation: number
  isSpinning: boolean
  onSpinClick: () => void
  disabled: boolean
  buttonLabel?: string
}

// 將極座標轉換為 SVG 路徑的扇形
function describeArc(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number,
): string {
  const toRad = (deg: number) => (deg * Math.PI) / 180
  const x1 = cx + r * Math.sin(toRad(startAngle))
  const y1 = cy - r * Math.cos(toRad(startAngle))
  const x2 = cx + r * Math.sin(toRad(endAngle))
  const y2 = cy - r * Math.cos(toRad(endAngle))
  const largeArc = endAngle - startAngle > 180 ? 1 : 0
  return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`
}

export function WheelSpinner({
  segments,
  rotation,
  isSpinning,
  onSpinClick,
  disabled,
  buttonLabel = '轉動！',
}: WheelSpinnerProps) {
  const segmentAngle = 360 / segments.length
  const cx = 200
  const cy = 200
  const r = 180
  const textR = 130  // 文字距圓心距離

  return (
    <div className="relative w-full max-w-[440px] mx-auto select-none">
      {/* 固定指針（▼）指向轉盤頂部 */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-20"
        aria-hidden="true"
      >
        <div className="w-0 h-0 border-l-[12px] border-r-[12px] border-t-[24px] border-l-transparent border-r-transparent border-t-red-500 drop-shadow-md" />
      </div>

      {/* 轉盤 SVG */}
      <div
        className={`relative ${isSpinning ? 'wheel-spinning' : ''}`}
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        <svg
          viewBox="0 0 400 400"
          className="w-full h-full drop-shadow-xl"
          aria-label="幸運轉盤"
        >
          {segments.map((segment, index) => {
            const startAngle = index * segmentAngle
            const endAngle = startAngle + segmentAngle
            const midAngle = startAngle + segmentAngle / 2
            const toRad = (deg: number) => (deg * Math.PI) / 180

            // 文字位置
            const textX = cx + textR * Math.sin(toRad(midAngle))
            const textY = cy - textR * Math.cos(toRad(midAngle))

            return (
              <g key={segment.id}>
                {/* 扇形 */}
                <path
                  d={describeArc(cx, cy, r, startAngle, endAngle)}
                  fill={segment.color}
                  stroke="#ffffff"
                  strokeWidth="2"
                  data-segment={segment.id}
                />
                {/* 獎項文字 */}
                <text
                  x={textX}
                  y={textY}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill={segment.textColor}
                  fontSize="14"
                  fontWeight="bold"
                  transform={`rotate(${midAngle}, ${textX}, ${textY})`}
                >
                  {segment.label}
                </text>
              </g>
            )
          })}
          {/* 中心圓（遮蓋扇形中心交接點） */}
          <circle cx={cx} cy={cy} r={50} fill="white" stroke="#e5e7eb" strokeWidth="2" />
        </svg>

        {/* 中央啟動按鈕 */}
        <SpinButton
          onClick={onSpinClick}
          disabled={disabled}
          label={buttonLabel}
        />
      </div>
    </div>
  )
}
