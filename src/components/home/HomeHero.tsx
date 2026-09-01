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
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-32">
      <div className="mx-auto max-w-5xl px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-center">
          
          {/* Opening Statement */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            className="md:col-span-7 space-y-8"
          >
            <div className="space-y-2">
              <span className="inline-block text-[11px] font-medium tracking-[0.2em] uppercase text-accent font-sans">
                Prologue · {location}
              </span>
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] leading-[1.2] tracking-[-0.015em] text-foreground font-normal">
                Some journeys are measured in kilometres.
                <br />
                <span className="text-foreground-muted font-light italic">
                  Others unfold through classrooms, pages, people and years.
                </span>
              </h1>
            </div>

            <div className="pt-2 border-l-2 border-accent/40 pl-5 space-y-3">
              <p className="font-display text-xl sm:text-2xl text-foreground font-medium">
                Mine began in Manahari.
              </p>
              <p className="text-sm text-foreground-muted leading-relaxed font-sans max-w-lg">
                {introduction ||
                  'Grew up in Makawanpur, shaped by books, classrooms, and roads, and currently continuing my studies in South Korea. This space is a digital journal of life stanzas and memory fragments.'}
              </p>
            </div>
          </motion.div>

          {/* Memory Photograph (Restrained scale, memory frame) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
            className="md:col-span-5 flex justify-center md:justify-end"
          >
            <PortraitImage
              src={profileImage}
              alt={fullName || 'Bikash Baniya'}
              caption={fullName || 'Bikash Baniya'}
              location={location}
              priority
            />
          </motion.div>

        </div>
      </div>
    </section>
  )
}
