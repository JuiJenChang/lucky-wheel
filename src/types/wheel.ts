// 轉盤扇形的設定資料
export interface WheelSegment {
  id: string
  label: string
  type: 'prize' | 'cash'
  description: string
  color: string
  textColor: string
}

// 儲存於 localStorage 的轉動紀錄
export interface SpinRecord {
  lastSpinDate: string    // YYYY-MM-DD 格式
  lastSpinResult: string  // segment.id
}

// 轉盤元件的執行時狀態
export type SpinStatus = 'idle' | 'spinning' | 'done' | 'already_spun'

export interface SpinState {
  status: SpinStatus
  currentRotation: number
  result: WheelSegment | null
  nextSpinTime: Date | null
}
