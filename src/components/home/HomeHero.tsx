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
  profileImage = '/images/profile-portrait.webp',
}: HomeHeroProps) {
  return (
    <section className="relative pt-6 pb-6 sm:pt-8 sm:pb-8 md:pt-10 md:pb-10 overflow-hidden bg-home-bg">
      <div className="mx-auto max-w-5xl px-6 sm:px-8 md:px-12">
        
        {/* Editorial Frontispiece Composition (Text First, Portrait Below on Mobile) */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 sm:gap-10 md:gap-14">
          
          {/* Book Opening Prose with Emotional Pauses */}
          <div className="md:max-w-lg lg:max-w-xl space-y-4 sm:space-y-5 -translate-y-1 md:-translate-y-3">
            
            <ScrollReveal>
              <h1 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-[3.15rem] font-normal leading-[1.2] tracking-[-0.015em] text-foreground">
                Some journeys are measured in kilometres.
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={60}>
              <p className="font-display text-xl sm:text-2xl md:text-[1.85rem] text-foreground/90 font-normal italic leading-[1.3] tracking-[-0.01em]">
                Others unfold through classrooms,
                <br />
                pages, people and years.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={120} className="pt-0.5">
              <p className="font-display text-xl sm:text-2xl md:text-[2rem] text-foreground font-medium leading-[1.25] tracking-tight">
                Mine began in Manahari.
              </p>
            </ScrollReveal>

          </div>

          {/* Memory Portrait Frame */}
          <ScrollReveal delay={100} className="flex justify-center md:justify-end shrink-0 pt-3 md:pt-6 lg:pt-8">
            <PortraitImage
              src={profileImage}
              alt={fullName || 'Bikash Baniya'}
              caption={fullName || 'Bikash Baniya'}
              maxWidth="w-60 sm:w-72 md:w-80 lg:w-[22rem]"
              priority
            />
          </ScrollReveal>

        </div>
      </div>
    </section>
  )
}
