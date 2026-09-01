import React from 'react'
import { PortraitImage } from '@/components/media/PortraitImage'
import { ScrollReveal } from '@/components/common/ScrollReveal'

export interface HomeHeroProps {
  fullName?: string
  location?: string
  profileImage?: string
  introduction?: string
}

export function HomeHero({
  fullName = 'Bikash Baniya',
  location,
  profileImage = '/images/profile-portrait.webp',
}: HomeHeroProps) {
  return (
    <section className="relative pt-6 pb-20 sm:pt-12 sm:pb-28 md:pt-16 md:pb-36 overflow-hidden bg-home-bg">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 md:px-12">
        
        {/* Editorial Composition: Desktop (Statement Left, Portrait Right) | Mobile (Portrait First, Statement Second) */}
        <div className="flex flex-col-reverse md:flex-row md:items-start md:justify-between gap-12 sm:gap-14 md:gap-16 lg:gap-24">
          
          {/* Staged Editorial Opening Prose */}
          <div className="md:max-w-xl lg:max-w-2xl space-y-8 md:pt-2">
            
            {/* Stage 1: Bold Declaration */}
            <ScrollReveal>
              <span className="inline-block text-[11px] font-sans font-medium tracking-[0.25em] uppercase text-accent mb-4">
                Prologue {location ? `· ${location}` : ''}
              </span>
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.6rem] font-normal leading-[1.14] tracking-[-0.018em] text-foreground">
                Some journeys are measured in kilometres.
              </h1>
            </ScrollReveal>

            {/* Stage 2: Reflective Poetic Clause */}
            <ScrollReveal delay={100} className="md:pl-4">
              <p className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground-muted font-light italic leading-[1.28]">
                Others unfold through classrooms,
                <br className="hidden sm:inline" />
                pages, people and years.
              </p>
            </ScrollReveal>

            {/* Stage 3: Grounded Milestone Punchline */}
            <ScrollReveal delay={200} className="pt-2 md:pl-4">
              <div className="inline-block border-l-2 border-accent pl-5 py-1">
                <p className="font-display text-2xl sm:text-3xl md:text-[2.1rem] text-foreground font-medium tracking-tight">
                  Mine began in Manahari.
                </p>
              </div>
            </ScrollReveal>

          </div>

          {/* Portrait Photograph Frame */}
          <ScrollReveal delay={120} className="flex justify-center md:justify-end shrink-0">
            <div className="transform md:rotate-[-0.5deg] hover:rotate-0 transition-transform duration-500">
              <PortraitImage
                src={profileImage}
                alt={fullName || 'Bikash Baniya'}
                caption={fullName || 'Bikash Baniya'}
                location={location}
                maxWidth="w-64 sm:w-72 md:w-80"
                priority
              />
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  )
}
