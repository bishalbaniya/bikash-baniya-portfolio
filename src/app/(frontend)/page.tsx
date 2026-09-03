import { HomeHero } from "@/components/home/HomeHero";
import { JourneyPreview } from "@/components/home/JourneyPreview";
import { PoetryFragment } from "@/components/home/PoetryFragment";
import { MemoryPreview } from "@/components/home/MemoryPreview";
import { CurrentChapter } from "@/components/home/CurrentChapter";
import { ClosingThought } from "@/components/home/ClosingThought";
import { getProfile } from "@/lib/queries/profile";
import { getJourneyEntries } from "@/lib/queries/journey";
import { getFeaturedPoems } from "@/lib/queries/poems";
import { getFeaturedMemories } from "@/lib/queries/memories";
import { getSiteSettings } from "@/lib/queries/settings";
import { buildMetadata } from "@/lib/seo";
import { getHomepageStructuredData } from "@/lib/structured-data";
import { StructuredData } from "@/components/seo/StructuredData";
import type { Metadata } from "next";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
	const [profile, settings] = await Promise.all([
		getProfile(),
		getSiteSettings(),
	]);
	const heroImage = profile?.profile_image || undefined;
	const description =
		profile?.introduction ||
		settings?.siteDescription ||
		settings?.seoDefaults?.metaDescription ||
		"A personal website of Bikash Baniya's journey, poems, and memories.";

	return buildMetadata({
		title: profile?.full_name?.trim() || "Bikash Baniya",
		absoluteTitle: true,
		description,
		url: "/",
		image: heroImage
			? {
					url: heroImage,
					width: 800,
					height: 1000,
				}
			: undefined,
		type: "website",
		authorName: profile?.full_name || "Bikash Baniya",
		twitterHandle: "bikashbaniya",
	});
}

export default async function Home() {
	const [profile, journeyResult, featuredPoemsResult, featuredMemoriesResult] =
		await Promise.all([
			getProfile(),
			getJourneyEntries(),
			getFeaturedPoems(),
			getFeaturedMemories(),
		]);

	const journeyEntries = journeyResult.docs;
	const featuredPoem = featuredPoemsResult.docs[0] || null;
	const memories = featuredMemoriesResult.docs;

	const chapterMeta =
		profile?.social_links && typeof profile.social_links === 'object' && !Array.isArray(profile.social_links)
			? (profile.social_links as Record<string, string>)
			: {};

	return (
		<>
			<StructuredData scripts={getHomepageStructuredData()} />

			{/* 1. Opening Scene */}
			<HomeHero
				fullName={profile?.full_name || "Bikash Baniya"}
				location={profile?.location || "South Korea"}
				profileImage={profile?.profile_image || "/images/profile-portrait.webp"}
				introduction={profile?.introduction || undefined}
			/>

			{/* 2. Journey Milestones Preview */}
			<JourneyPreview entries={journeyEntries} />

			{/* 3. Poetry Fragment (Emotional Stanzas) */}
			<PoetryFragment poem={featuredPoem} />

			{/* 4. Archival Memory Fragments */}
			<MemoryPreview memories={memories} />

			{/* 5. Current Chapter (Diary Entry) */}
			<CurrentChapter
				label={profile?.current_chapter_label}
				description={profile?.current_chapter_description}
				location={profile?.location}
				badge={chapterMeta.chapter_badge}
				subtitle={chapterMeta.chapter_subtitle}
				status={chapterMeta.chapter_status}
				sublocation={chapterMeta.chapter_sublocation}
			/>

			{/* 6. Closing Thought */}
			<ClosingThought
				label={chapterMeta.epilogue_label}
				quote={chapterMeta.epilogue_quote}
				author={chapterMeta.epilogue_author}
			/>
		</>
	);
}
