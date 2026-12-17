import Link from 'next/link'
import { SmartImage } from '../media/SmartImage'
import type { Profile } from '@/lib/types/database'
import { portraitFor } from '@/lib/portraits'
export function HomeHero({ profile }: { profile: Pick<Profile, 'profile_image' | 'full_name'> | null }) {
  const image = portraitFor('home', profile?.profile_image)
  const cutout = image !== profile?.profile_image
  return (
    <section className="opening">
      <div>
        <h1>
          Bikash <em>Baniya</em>
        </h1>
        <p>
          Some journeys are measured in kilometres.
          <br />
          Others unfold through classrooms, pages, people and years.
        </p>
        <p>Mine began in Manahari.</p>
        <Link className="under" href="/about">
          About me
        </Link>
      </div>
      {profile?.profile_image && (
        <figure className={cutout ? 'author-cutout' : undefined}>
          <SmartImage
            src={image}
            alt={profile.full_name}
            unoptimized={cutout}
            priority
            fill
            sizes="(max-width: 700px) 90vw, (max-width:1100px) 42vw, 520px"
          />
        </figure>
      )}
    </section>
  )
}
