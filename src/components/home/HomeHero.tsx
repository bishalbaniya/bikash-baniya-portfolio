'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { PortraitImage } from '@/components/media/PortraitImage'

interface HomeHeroProps {
  fullName: string
  location?: string
  profileImage?: string
  introduction?: string
}

export function HomeHero({
  fullName,
  location = 'South Korea',
  profileImage = '/images/profile-portrait.webp',
  introduction,
}: HomeHeroProps) {
  return (
    <section className="relative pt-8 pb-20 sm:pt-14 sm:pb-28 md:pt-20 md:pb-36 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 md:px-12">
        
        {/* Asymmetric Organic Composition */}
        <div className="flex flex-col-reverse md:flex-row md:items-start md:justify-between gap-12 md:gap-16 lg:gap-24">
          
          {/* Main Statement & Narrative Context */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="md:max-w-2xl lg:max-w-2xl space-y-8 md:pt-4"
          >
            <div className="space-y-3">
              <span className="inline-block text-[11px] font-medium tracking-[0.25em] uppercase text-accent font-sans">
                A Living Digital Book · {location}
              </span>

              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.18] tracking-[-0.015em] text-foreground font-normal">
                Some journeys are measured in kilometres.
                <br />
                <span className="text-foreground-muted font-light italic">
                  Others unfold through classrooms, pages, people and years.
                </span>
              </h1>
            </div>

            {/* Organic Offset Story Note */}
            <div className="pt-2 md:pl-8 md:border-l-2 md:border-accent/40 space-y-3">
              <p className="font-display text-2xl sm:text-3xl text-foreground font-medium">
                Mine began in Manahari.
              </p>
              <p className="text-sm sm:text-base text-foreground-muted leading-relaxed font-sans max-w-xl">
                {introduction ||
                  'Grew up in Makawanpur, shaped by books, classrooms, and roads, and currently continuing my studies in South Korea. This space is a personal journal of life stanzas and memory fragments.'}
              </p>
            </div>
          </motion.div>

          {/* Memory Photograph Frame (Asymmetric Offset & Mobile-first placement) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center md:justify-end shrink-0 md:pt-2"
          >
            <PortraitImage
              src={profileImage}
              alt={fullName || 'Bikash Baniya'}
              caption={fullName || 'Bikash Baniya'}
              location={location}
              maxWidth="w-64 sm:w-72 md:w-80"
              priority
            />
          </motion.div>

        </div>
      </div>
    </section>
  )
}
