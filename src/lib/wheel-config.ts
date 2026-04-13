import type { WheelSegment } from '@/types/wheel'

// 轉盤六格獎項靜態設定（四個獎品、兩個現金）
export const WHEEL_SEGMENTS: WheelSegment[] = [
  {
    id: 'prize-a',
    label: '獎品 A',
    type: 'prize',
    description: '精美餐具組一套',
    color: '#FF6B6B',
    textColor: '#FFFFFF',
  },
  {
    id: 'cash-1',
    label: '現金 50',
    type: 'cash',
    description: '現金獎勵 50 元',
    color: '#4ECDC4',
    textColor: '#FFFFFF',
  },
  {
    id: 'prize-b',
    label: '獎品 B',
    type: 'prize',
    description: '保溫杯乙個',
    color: '#45B7D1',
    textColor: '#FFFFFF',
  },
  {
    id: 'prize-c',
    label: '獎品 C',
    type: 'prize',
    description: '精裝書籍一本',
    color: '#96CEB4',
    textColor: '#FFFFFF',
  },
  {
    id: 'cash-2',
    label: '現金 100',
    type: 'cash',
    description: '現金獎勵 100 元',
    color: '#FFEAA7',
    textColor: '#2D3436',
  },
  {
    id: 'prize-d',
    label: '獎品 D',
    type: 'prize',
    description: '手工皂禮盒組',
    color: '#DDA0DD',
    textColor: '#FFFFFF',
  },
]

// 每格佔 60 度（360 / 6）
export const SEGMENT_ANGLE = 360 / WHEEL_SEGMENTS.length
