'use client'

type ReadingMode = 'paper' | 'dark'

type ReadingControlsProps = {
  mode: ReadingMode
  onModeChange: (mode: ReadingMode) => void
}

export function ReadingControls({ mode, onModeChange }: ReadingControlsProps) {
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={() => onModeChange('paper')}
        className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors duration-260 ${
          mode === 'paper'
            ? 'border-foreground text-foreground'
            : 'border-border text-foreground-muted hover:text-foreground'
        }`}
        aria-pressed={mode === 'paper'}
      >
        Paper
      </button>
      <button
        type="button"
        onClick={() => onModeChange('dark')}
        className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors duration-260 ${
          mode === 'dark'
            ? 'border-foreground text-foreground'
            : 'border-border text-foreground-muted hover:text-foreground'
        }`}
        aria-pressed={mode === 'dark'}
      >
        Dark
      </button>
    </div>
  )
}
