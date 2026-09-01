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
    <section className="relative pt-6 pb-14 sm:pt-10 sm:pb-20 md:pt-14 md:pb-24 overflow-hidden bg-home-bg">
      <div className="mx-auto max-w-5xl px-6 sm:px-8 md:px-12">
        
        {/* Balanced Editorial Composition: Desktop (Prose Left, Portrait Right) | Mobile (Portrait First, Prose Second) */}
        <div className="flex flex-col-reverse md:flex-row md:items-start md:justify-between gap-10 sm:gap-12 md:gap-14 lg:gap-18">
          
          {/* Staged Editorial Opening Prose */}
          <div className="md:max-w-lg lg:max-w-xl space-y-6 md:pt-1">
            
            <ScrollReveal>
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.2rem] font-normal leading-[1.18] tracking-[-0.015em] text-foreground">
                Some journeys are measured in kilometres.
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={90} className="md:pl-3">
              <p className="font-display text-2xl sm:text-3xl md:text-3xl text-foreground-muted font-light italic leading-[1.3]">
                Others unfold through classrooms,
                <br />
                pages, people and years.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={180} className="pt-2 md:pl-3">
              <div className="inline-block border-l-2 border-accent pl-4 py-0.5">
                <p className="font-display text-2xl sm:text-3xl text-foreground font-medium tracking-tight">
                  Mine began in Manahari.
                </p>
              </div>
            </ScrollReveal>

          </div>

          {/* Memory Portrait Frame */}
          <ScrollReveal delay={100} className="flex justify-center md:justify-end shrink-0">
            <div className="transform md:rotate-[-0.5deg] hover:rotate-0 transition-transform duration-500">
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
