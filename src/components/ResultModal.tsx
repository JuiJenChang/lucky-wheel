'use client'

import type { WheelSegment } from '@/types/wheel'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'

interface ResultModalProps {
  isOpen: boolean
  result: WheelSegment | null
  onClose: () => void
}

export function ResultModal({ isOpen, result, onClose }: ResultModalProps) {
  if (!result) return null

  const typeLabel = result.type === 'cash' ? '現金獎勵' : '實物獎品'
  const typeColor = result.type === 'cash' ? 'text-green-600' : 'text-purple-600'

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md text-center">
        <DialogHeader>
          <div className="flex justify-center mb-2">
            <span
              className={`text-xs font-semibold px-3 py-1 rounded-full ${
                result.type === 'cash'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-purple-100 text-purple-700'
              }`}
            >
              {typeLabel}
            </span>
          </div>
          <DialogTitle className={`text-2xl font-bold ${typeColor}`}>
            🎉 恭喜獲得！
          </DialogTitle>
          <div
            className="text-4xl font-black mt-2"
            style={{ color: result.color }}
          >
            {result.label}
          </div>
          <DialogDescription className="text-base mt-1">
            {result.description}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="mt-4">
          <Button
            onClick={onClose}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white"
          >
            太棒了！關閉
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
