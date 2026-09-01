'use client'

import { ReactNode } from 'react'

type TimelineWrapperProps = {
  children: ReactNode
}

export function TimelineWrapper({ children }: TimelineWrapperProps) {
  return (
    <div className="journey-timeline relative">
      {children}
    </div>
  )
}
