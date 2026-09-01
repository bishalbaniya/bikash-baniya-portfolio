import React, { ReactNode } from 'react'

type TimelineWrapperProps = {
  children: ReactNode
}

export function TimelineWrapper({ children }: TimelineWrapperProps) {
  return (
    <div className="relative mx-auto max-w-5xl px-6 sm:px-8 md:px-12 bg-journey-bg text-journey-text">
      {/* Central/Left Connecting Timeline Spine */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-8 md:left-12 top-0 bottom-0 w-[2px] bg-gradient-to-b from-accent/5 via-accent/30 to-accent/5"
      />
      <div className="relative space-y-12 sm:space-y-16 md:space-y-20 pt-4 pb-12 sm:pt-6 sm:pb-16 md:pt-6 md:pb-20">
        {children}
      </div>
    </div>
  )
}
