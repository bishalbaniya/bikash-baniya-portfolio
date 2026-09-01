'use client'

import React from 'react'
import { Container } from '@/components/ui/Container'
import { TextLink } from '@/components/ui/TextLink'
import { SmartImage } from '@/components/media/SmartImage'
import type { HomeHeroModel } from './home-types'

type HomeHeroProps = HomeHeroModel

export function HomeHero({
  name,
  eyebrow,
  introduction,
  image,
}: HomeHeroProps) {
  return (
    <section
      aria-labelledby="home-hero-title"
      className="border-b border-border bg-background"
    >
      <Container width="wide">
        <div
          className="
            grid
            min-h-[calc(100svh-5rem)]
            items-center
            gap-12
            py-14
            sm:py-16
            lg:grid-cols-12
            lg:gap-16
            lg:py-20
          "
        >
          <div className={image ? 'lg:col-span-8' : 'lg:col-span-9'}>
            {eyebrow && (
              <p className="font-body text-eyebrow font-semibold uppercase tracking-wider text-accent">
                {eyebrow}
              </p>
            )}

            <h1
              id="home-hero-title"
              className="mt-4 font-display text-display-hero font-medium text-foreground"
            >
              {name}
            </h1>

            {introduction && (
              <p className="mt-6 max-w-xl text-lead text-foreground-muted">
                {introduction}
              </p>
            )}

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <TextLink href="/journey">Read the journey</TextLink>
              <TextLink href="/poetry">Read the writing</TextLink>
            </div>
          </div>

          {image && (
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="relative mx-auto lg:mr-0 aspect-[4/5] w-full max-w-[280px] sm:max-w-[320px] overflow-hidden rounded-[2px] border border-border bg-background-elevated p-1 shadow-sm transition-transform duration-500 hover:scale-[1.01]">
                <div className="relative h-full w-full overflow-hidden rounded-[1px]">
                  <SmartImage
                    src={image.src}
                    alt={image.alt}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 80vw, 320px"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}
