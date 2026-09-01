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
    <section className="relative pt-8 pb-16 sm:pt-14 sm:pb-24 md:pt-18 md:pb-28 overflow-hidden bg-home-bg">
      <div className="mx-auto max-w-5xl px-6 sm:px-8 md:px-12">
        
        {/* Editorial Frontispiece Composition */}
        <div className="flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-12 sm:gap-14 md:gap-16">
          
          {/* Book Opening Prose with Emotional Pauses */}
          <div className="md:max-w-lg lg:max-w-xl space-y-8">
            
            <ScrollReveal>
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.35rem] font-normal leading-[1.15] tracking-[-0.02em] text-foreground">
                Some journeys are measured in kilometres.
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <p className="font-display text-2xl sm:text-3xl md:text-[2rem] text-foreground-muted font-light italic leading-[1.35] tracking-[-0.01em]">
                Others unfold through classrooms,
                <br />
                pages, people and years.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={160} className="pt-2">
              <p className="font-display text-2xl sm:text-3xl md:text-[2.15rem] text-foreground font-medium tracking-tight">
                Mine began in Manahari.
              </p>
            </ScrollReveal>

          </div>

          {/* Memory Portrait Frame */}
          <ScrollReveal delay={100} className="flex justify-center md:justify-end shrink-0">
            <div className="transform md:rotate-[-0.5deg] hover:rotate-0 transition-transform duration-500 shadow-photo rounded-md bg-white p-2">
              <PortraitImage
                src={profileImage}
                alt={fullName || 'Bikash Baniya'}
                caption={fullName || 'Bikash Baniya'}
                maxWidth="w-60 sm:w-68 md:w-72"
                priority
              />
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  )
}
