import { cache } from "react";
import {
	createPublicClient,
	createClient,
	isSupabaseConfigured,
} from "../supabase/server";
import type { Poem } from "../types/database";
import { dummyPoems } from "../dummy-content";

const fallbackPoemDocs: Poem[] = dummyPoems.map((p) => ({
	id: String(p.id),
	title: p.title,
	slug: p.slug,
	language: p.language,
	poem_type: p.poemType,
	first_line: p.excerpt,
	full_poem: p.body
		? (p.body as { root?: { children?: Array<{ children?: Array<{ text?: string }> }> } } )
			?.root?.children
			?.map((node) => node.children?.map((c) => c.text || '').join('') || '')
			?.join('\n') || p.excerpt || ''
		: p.excerpt || '',
	cover_image: undefined,
	audio_url: undefined,
	written_at: p.writtenAt,
	written_location: p.writtenLocation,
	homepage_featured: p.featured,
	display_order: p.featuredOrder,
	created_at: p.createdAt,
	updated_at: p.updatedAt,
})) as Poem[];

export const getPoems = cache(async function getPoems(): Promise<{
	docs: Poem[];
	totalDocs: number;
}> {
	if (!isSupabaseConfigured()) {
		return { docs: fallbackPoemDocs, totalDocs: fallbackPoemDocs.length };
	}

	try {
		const supabase = createPublicClient();
		const { data, error } = await supabase
			.from("poems")
			.select("*")
			.order("display_order", { ascending: true });

		if (error || !data || data.length === 0) {
			return { docs: fallbackPoemDocs, totalDocs: fallbackPoemDocs.length };
		}

		return { docs: data as Poem[], totalDocs: data.length };
	} catch (error) {
		console.error("[getPoems] Error fetching poems:", error);
		return { docs: fallbackPoemDocs, totalDocs: fallbackPoemDocs.length };
	}
});

export const getFeaturedPoems = cache(
	async function getFeaturedPoems(): Promise<{
		docs: Poem[];
		totalDocs: number;
	}> {
		if (!isSupabaseConfigured()) {
			const featured = fallbackPoemDocs.filter((p) => p.homepage_featured);
			return {
				docs: featured.length > 0 ? featured : fallbackPoemDocs.slice(0, 3),
				totalDocs: featured.length,
			};
		}

		try {
			const supabase = createPublicClient();
			const { data, error } = await supabase
				.from("poems")
				.select("*")
				.eq("homepage_featured", true)
				.order("display_order", { ascending: true });

			if (error || !data || data.length === 0) {
				const all = await getPoems();
				const featured = all.docs.filter((p) => p.homepage_featured);
				return {
					docs: featured.length > 0 ? featured : all.docs.slice(0, 3),
					totalDocs: featured.length,
				};
			}

			return { docs: data as Poem[], totalDocs: data.length };
		} catch (error) {
			console.error("[getFeaturedPoems] Error:", error);
			return {
				docs: fallbackPoemDocs.slice(0, 3),
				totalDocs: fallbackPoemDocs.length,
			};
		}
	},
);

export const getJourneyFeaturedPoem = cache(
	async function getJourneyFeaturedPoem(): Promise<Poem | null> {
		const { docs: allPoems } = await getPoems();
		if (allPoems.length === 0) return null;

		if (isSupabaseConfigured()) {
			try {
				const supabase = createPublicClient();
				const { data: profile } = await supabase
					.from("profile")
					.select("social_links")
					.eq("id", 1)
					.maybeSingle();

				if (
					profile?.social_links &&
					typeof profile.social_links === "object" &&
					!Array.isArray(profile.social_links)
				) {
					const meta = profile.social_links as Record<string, string>;
					if (meta.journey_featured_poem_id) {
						const matched = allPoems.find((p) => p.id === meta.journey_featured_poem_id);
						if (matched) return matched;
					}
				}
			} catch (error) {
				console.error("[getJourneyFeaturedPoem] Error fetching featured poem:", error);
			}
		}

		// Fallback: pick poem with location, or first poem
		const withLocation = allPoems.find((p) => p.written_location);
		return withLocation || allPoems[0] || null;
	},
);

export const getPoemBySlug = cache(async function getPoemBySlug(
	slug: string,
): Promise<Poem | null> {
	if (!isSupabaseConfigured()) {
		return (
			fallbackPoemDocs.find((p) => p.slug === slug) ||
			fallbackPoemDocs[0] ||
			null
		);
	}

	try {
		const supabase = createPublicClient();
		const { data, error } = await supabase
			.from("poems")
			.select("*")
			.eq("slug", slug)
			.maybeSingle();

		if (error || !data) {
			const { docs } = await getPoems();
			return docs.find((p) => p.slug === slug) || docs[0] || null;
		}

		return data as Poem;
	} catch (error) {
		console.error("[getPoemBySlug] Error:", error);
		return fallbackPoemDocs.find((p) => p.slug === slug) || null;
	}
});

export async function createPoem(
	poem: Partial<Poem>,
): Promise<{ success: boolean; data?: Poem; error?: string }> {
	try {
		const supabase = await createClient();
		const { data, error } = await supabase
			.from("poems")
			.insert([poem])
			.select()
			.single();

		if (error) return { success: false, error: error.message };
		return { success: true, data: data as Poem };
	} catch (err: unknown) {
		return {
			success: false,
			error: err instanceof Error ? err.message : "Error creating poem",
		};
	}
}

export async function updatePoem(
	id: string,
	poem: Partial<Poem>,
): Promise<{ success: boolean; data?: Poem; error?: string }> {
	try {
		const supabase = await createClient();
		const { data, error } = await supabase
			.from("poems")
			.update(poem)
			.eq("id", id)
			.select()
			.single();

		if (error) return { success: false, error: error.message };
		return { success: true, data: data as Poem };
	} catch (err: unknown) {
		return {
			success: false,
			error: err instanceof Error ? err.message : "Error updating poem",
		};
	}
}

export async function deletePoem(
	id: string,
): Promise<{ success: boolean; error?: string }> {
	try {
		const supabase = await createClient();
		const { error } = await supabase.from("poems").delete().eq("id", id);

		if (error) return { success: false, error: error.message };
		return { success: true };
	} catch (err: unknown) {
		return {
			success: false,
			error: err instanceof Error ? err.message : "Error deleting poem",
		};
	}
}
