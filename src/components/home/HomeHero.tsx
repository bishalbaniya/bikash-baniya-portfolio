import { IntentLink } from '@/components/common/IntentLink'
import { SmartImage } from '../media/SmartImage'
import type { Profile } from '@/lib/types/database'
export function HomeHero({ profile }: { profile: Pick<Profile, 'profile_image' | 'full_name'> | null }) {
  // The bundled file is byte-identical to this versioned upload. A CMS replacement bypasses it.
  const image =
    profile?.profile_image ===
    'https://res.cloudinary.com/ereqj4va/image/upload/v1797498570/bikash-portraits/bikash-baniya-dec2026.webp'
      ? '/bikash-baniya.webp'
      : profile?.profile_image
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
        <IntentLink className="under" href="/about">
          About me
        </IntentLink>
      </div>
      {profile?.profile_image && (
        <figure
          className="author-cutout"
          style={{ '--portrait-mask': 'url(' + JSON.stringify(image) + ')' } as React.CSSProperties}
        >
          <SmartImage
            src={image}
            alt={profile.full_name}
            unoptimized
            priority
            fill
            sizes="(max-width: 700px) 90vw, (max-width:1100px) 42vw, 520px"
          />
        </figure>
      )}
    </section>
  )
}
