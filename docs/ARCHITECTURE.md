# Architecture

The App Router separates the public layout in `src/app/(frontend)` from the neutral CMS in `src/app/admin`. Both use the root fonts and metadata. Public server components read published content with an anonymous Supabase client, even when an administrator is signed in. React cache deduplicates reads within a render. Rich text is Unicode text with paragraph and line breaks. Keep the opening copy in HomeHero unchanged.

The home page uses the profile portrait, three published poems with featured selections first, featured photographs filled out with the most recent memories and recent notebook entries. About uses the biography, introduction, second portrait and contact address. The poem reader switches text and audio together. Enabled background music attempts autoplay on entry and stays mounted across public navigation. Browsers may require an interaction first.

## Atmosphere

* The location search lists region and country. The server resolves the selected GeoNames ID again using Open-Meteo. The city record stores coordinates, elevation and IANA zone. No geolocation permission or browser timezone is used.
* The provider adapter in `src/lib/atmosphere/provider.ts` requests ERA5 daily means and totals for 2015–2024. Each stored profile contains twelve averages of temperature, precipitation and snowfall. These are ten-year estimates for visual design, not official climate normals. Classification uses annual temperature range, heat, precipitation concentration, warm-season rainfall share and snow. It follows local peaks and troughs in either hemisphere. Custom calendar dates override classification. Palette interpolation starts on each boundary, lasts up to fourteen days and wraps across December.
* Solar and lunar positions use Astronomy Engine locally. The observer includes elevation. Civil dawn and dusk use −6°. Rise and set searches are scoped to the local calendar day. Missing events display a dash. The moon's lit limb points toward the sun in local horizon coordinates. The full viewport sky projects azimuth horizontally and compresses altitude to keep the sun and moon above the text. Layered silhouettes are illustrative. The Studio uses the same sky and introduction components.
* The composer applies season, continuous solar light, visible lunar illumination and weather in order. It then selects contrasting ink, secondary text and links. CSS variables are scoped to the literary layout or the preview. Static defaults in `src/styles/tokens.css` cover unconfigured locations and service failure. The root background does not set the CMS palette.
* The server renders a timestamped initial environment. The persistent browser provider updates celestial calculations each minute and checks the public snapshot every three minutes while visible. The cache is demand-driven. PostgreSQL grants one refresh lease per city with a twelve-minute freshness window and a ninety-second retry window. The server retries a failed provider request once. Observations expire ninety minutes after the provider timestamp. No observation means no simulated weather. The canvas runs only for actual particle conditions, caps the frame rate, reduces mobile density and stops when hidden or reduced motion is enabled.
* Storage uses site_settings for the live pointer and configuration. A separate atmosphere_draft holds the editor's saved selection. Simulation data stays in browser state. The public API accepts no location or simulation parameters. It returns the published location, profile, configuration and valid observation only.

## Boundaries

The proxy protects the CMS shell. Management actions independently verify the Supabase user. RLS controls browser CRUD. Only server modules use the service key for climate, draft and weather storage. Cloudinary uploads go through the authenticated API. Removing a reference never deletes the original file automatically.

The migration is the authoritative SQL source. See DEPLOYMENT.md for upgrades and access provisioning.

## Atmosphere API

The editor uses authenticated server actions. The same operations are available to signed-in administrators as JSON endpoints. Search with `GET /api/admin/locations/search?q=Seoul`. Pass the selected numeric `id` to `POST /api/admin/atmosphere/preview` to resolve the city and its calendar. Pass `id` and `settings` to `PATCH /api/admin/atmosphere` to publish a resolved location. Settings contain `effects`, `intensity` from zero to one and a `calendar` array. An empty array selects automatic seasons. Send `id` to `POST /api/admin/atmosphere/refresh` to request a new observation subject to the shared lease. The public site reads `GET /api/atmosphere`. Weather older than 30 minutes is marked stale in the editor.
