'use client'

interface SpinButtonProps {
  onClick: () => void
  disabled: boolean
  label: string
}

export function SpinButton({ onClick, disabled, label }: SpinButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={[
        'absolute rounded-full font-bold text-sm text-center',
        'w-[22%] h-[22%]',
        'flex items-center justify-center',
        'shadow-lg border-4 border-white',
        'transition-all duration-200',
        'z-10',
        disabled
          ? 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-60'
          : 'bg-white text-purple-700 cursor-pointer hover:bg-purple-50 hover:scale-105 active:scale-95',
      ].join(' ')}
      style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
    >
      {label}
    </button>
  )
}
