import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { WheelSpinner } from '@/components/WheelSpinner'
import { WHEEL_SEGMENTS } from '@/lib/wheel-config'

describe('WheelSpinner', () => {
  const defaultProps = {
    segments: WHEEL_SEGMENTS,
    rotation: 0,
    isSpinning: false,
    onSpinClick: vi.fn(),
    disabled: false,
  }

  it('渲染正確數量的扇形（6 個）', () => {
    render(<WheelSpinner {...defaultProps} />)
    // 每個扇形應有對應的 SVG path
    const paths = document.querySelectorAll('[data-segment]')
    expect(paths).toHaveLength(6)
  })

  it('每個扇形顯示對應的獎項文字', () => {
    render(<WheelSpinner {...defaultProps} />)
    WHEEL_SEGMENTS.forEach((segment) => {
      expect(screen.getByText(segment.label)).toBeInTheDocument()
    })
  })

  it('中央有啟動按鈕', () => {
    render(<WheelSpinner {...defaultProps} />)
    expect(screen.getByRole('button')).toBeInTheDocument()
  })

  it('disabled 為 true 時按鈕不可點擊', () => {
    render(<WheelSpinner {...defaultProps} disabled={true} />)
    const button = screen.getByRole('button')
    expect(button).toBeDisabled()
  })

  it('disabled 為 false 時按鈕可點擊', () => {
    render(<WheelSpinner {...defaultProps} disabled={false} />)
    const button = screen.getByRole('button')
    expect(button).not.toBeDisabled()
  })
})
