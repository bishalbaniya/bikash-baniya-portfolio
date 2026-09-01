'use client'

import React from 'react'
import { PortraitImage } from '@/components/media/PortraitImage'
import { ScrollReveal } from '@/components/common/ScrollReveal'

interface HomeHeroProps {
  fullName: string
  location?: string
  profileImage?: string
  introduction?: string
}

export function HomeHero({
  fullName = 'Bikash Baniya',
  profileImage = '/images/profile-portrait.webp',
}: HomeHeroProps) {
  return (
    <section className="relative pt-6 pb-16 sm:pt-12 sm:pb-24 md:pt-16 md:pb-32 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 md:px-12">
        
        {/* Editorial Composition: Desktop (Statement Left, Portrait Right) | Mobile (Portrait First, Statement Second) */}
        <div className="flex flex-col-reverse md:flex-row md:items-start md:justify-between gap-10 sm:gap-12 md:gap-16 lg:gap-24">
          
          {/* Main Statement */}
          <ScrollReveal className="md:max-w-xl lg:max-w-2xl space-y-6 md:pt-2">
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.4rem] leading-[1.2] tracking-[-0.015em] text-foreground font-normal">
              Some journeys are measured in kilometres.
              <br />
              <span className="text-foreground-muted font-light italic">
                Others unfold through classrooms,
                <br className="hidden sm:inline" />
                pages, people and years.
              </span>
            </h1>

            <div className="pt-4 md:pl-6 md:border-l-2 md:border-accent/40">
              <p className="font-display text-2xl sm:text-3xl text-foreground font-medium">
                Mine began in Manahari.
              </p>
            </div>
          </ScrollReveal>

          {/* Portrait Photograph Frame */}
          <ScrollReveal delay={100} className="flex justify-center md:justify-end shrink-0">
            <PortraitImage
              src={profileImage}
              alt={fullName || 'Bikash Baniya'}
              caption={fullName || 'Bikash Baniya'}
              maxWidth="w-64 sm:w-72 md:w-80"
              priority
            />
          </ScrollReveal>

        </div>
      </div>
    </section>
  )
}
