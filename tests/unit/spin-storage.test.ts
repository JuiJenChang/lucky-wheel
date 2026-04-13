import { describe, it, expect, beforeEach } from 'vitest'
import {
  hasSpunToday,
  recordSpin,
  getTodaySpinResult,
  getNextSpinTime,
  clearSpinRecord,
} from '@/lib/spin-storage'

describe('spin-storage', () => {
  beforeEach(() => {
    // 每個測試前清除 localStorage
    localStorage.clear()
  })

  describe('hasSpunToday', () => {
    it('從未轉動時回傳 false', () => {
      expect(hasSpunToday()).toBe(false)
    })

    it('今日已轉動時回傳 true', () => {
      const today = new Date().toISOString().split('T')[0]
      localStorage.setItem('lucky-wheel:v1:last-spin-date', today)
      expect(hasSpunToday()).toBe(true)
    })

    it('昨日轉動時回傳 false', () => {
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]
      localStorage.setItem('lucky-wheel:v1:last-spin-date', yesterday)
      expect(hasSpunToday()).toBe(false)
    })
  })

  describe('recordSpin', () => {
    it('正確記錄今日日期', () => {
      recordSpin('prize-a')
      const today = new Date().toISOString().split('T')[0]
      expect(localStorage.getItem('lucky-wheel:v1:last-spin-date')).toBe(today)
    })

    it('正確記錄轉動結果', () => {
      recordSpin('cash-1')
      expect(localStorage.getItem('lucky-wheel:v1:last-spin-result')).toBe('cash-1')
    })
  })

  describe('getTodaySpinResult', () => {
    it('無紀錄時回傳 null', () => {
      expect(getTodaySpinResult()).toBeNull()
    })

    it('今日有轉動紀錄時回傳 segment id', () => {
      recordSpin('prize-b')
      expect(getTodaySpinResult()).toBe('prize-b')
    })

    it('昨日有轉動紀錄時回傳 null', () => {
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]
      localStorage.setItem('lucky-wheel:v1:last-spin-date', yesterday)
      localStorage.setItem('lucky-wheel:v1:last-spin-result', 'prize-a')
      expect(getTodaySpinResult()).toBeNull()
    })
  })

  describe('getNextSpinTime', () => {
    it('回傳明日 00:00:00 的 Date 物件', () => {
      const nextSpin = getNextSpinTime()
      const tomorrow = new Date()
      tomorrow.setDate(tomorrow.getDate() + 1)
      tomorrow.setHours(0, 0, 0, 0)
      expect(nextSpin.getFullYear()).toBe(tomorrow.getFullYear())
      expect(nextSpin.getMonth()).toBe(tomorrow.getMonth())
      expect(nextSpin.getDate()).toBe(tomorrow.getDate())
      expect(nextSpin.getHours()).toBe(0)
      expect(nextSpin.getMinutes()).toBe(0)
    })
  })

  describe('clearSpinRecord', () => {
    it('清除後 hasSpunToday 回傳 false', () => {
      recordSpin('prize-a')
      clearSpinRecord()
      expect(hasSpunToday()).toBe(false)
    })
  })
})
