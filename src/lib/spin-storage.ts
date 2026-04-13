const STORAGE_KEY_DATE = 'lucky-wheel:v1:last-spin-date'
const STORAGE_KEY_RESULT = 'lucky-wheel:v1:last-spin-result'

// 取得今日日期字串（YYYY-MM-DD）
function getTodayString(): string {
  return new Date().toISOString().split('T')[0]
}

// 判斷今日是否已轉動過
export function hasSpunToday(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const lastDate = localStorage.getItem(STORAGE_KEY_DATE)
    return lastDate === getTodayString()
  } catch {
    return false
  }
}

// 記錄本次轉動
export function recordSpin(segmentId: string): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(STORAGE_KEY_DATE, getTodayString())
    localStorage.setItem(STORAGE_KEY_RESULT, segmentId)
  } catch {
    // 在 private browsing 或儲存空間不足時靜默忽略
  }
}

// 取得今日轉動結果的 segment id（若今日未轉動則回傳 null）
export function getTodaySpinResult(): string | null {
  if (typeof window === 'undefined') return null
  try {
    // 直接讀日期，避免重複呼叫 hasSpunToday() 造成雙重讀取
    const lastDate = localStorage.getItem(STORAGE_KEY_DATE)
    if (lastDate !== getTodayString()) return null
    return localStorage.getItem(STORAGE_KEY_RESULT)
  } catch {
    return null
  }
}

// 取得下次可轉動時間（明日 00:00:00）
export function getNextSpinTime(): Date {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  tomorrow.setHours(0, 0, 0, 0)
  return tomorrow
}

// 清除轉動紀錄（開發/測試用）
export function clearSpinRecord(): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.removeItem(STORAGE_KEY_DATE)
    localStorage.removeItem(STORAGE_KEY_RESULT)
  } catch {
    // 靜默忽略
  }
}
