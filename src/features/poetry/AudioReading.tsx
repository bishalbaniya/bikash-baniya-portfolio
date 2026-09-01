type AudioReadingProps = {
  audioUrl?: string
}

export function AudioReading({ audioUrl }: AudioReadingProps) {
  if (!audioUrl) return null

  return (
    <div className="mt-10">
      <p className="text-xs text-foreground-muted uppercase tracking-wider mb-3">Listen to this poem</p>
      <audio controls className="w-full max-w-md" preload="none">
        <source src={audioUrl} type="audio/mpeg" />
      </audio>
    </div>
  )
}
