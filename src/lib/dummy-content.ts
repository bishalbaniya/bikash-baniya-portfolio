/**
 * Temporary dummy content for visual testing.
 *
 * This module provides fallback data when the CMS is empty
 * and the `useDummyContent` feature flag is enabled.
 *
 * DO NOT treat this as real biographical data.
 * Disable before production launch.
 */

export const DUMMY_MODE = true;

if (DUMMY_MODE && typeof window !== "undefined") {
	console.warn(
		"[DummyContent] Temporary dummy content mode is enabled. Disable before production.",
	);
}

function placeholderImage(
	width = 600,
	height = 400,
	label = "Temporary image",
) {
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <rect fill="#D9D6CF" width="${width}" height="${height}"/>
    <text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="#646B73" font-family="system-ui, sans-serif" font-size="14">${label}</text>
  </svg>`;
	return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function richText(text: string) {
	return {
		root: {
			type: "root" as const,
			children: [
				{
					type: "paragraph" as const,
					version: 0 as const,
					text,
				},
			],
			direction: null,
			format: "" as const,
			indent: 0 as const,
			version: 0 as const,
		},
	};
}

export const dummyProfile = {
	id: 1,
	fullName: "Bikash Baniya",
	shortName: "Bikash",
	shortIntroduction:
		"I grew up in Manahari and am currently continuing my undergraduate studies in South Korea. This site brings together parts of my journey, writing, photographs, and the small observations collected along the way.",
	biography: richText(
		"I grew up in Manahari and am currently continuing my undergraduate studies in South Korea. This site brings together parts of my journey, writing, photographs, and the small observations collected along the way.",
	),
	heroPortrait: {
		url: placeholderImage(600, 800, "Portrait"),
		alt: "Bikash Baniya",
	},
	secondaryPortrait: undefined,
	origin: {
		place: "Manahari, Makawanpur, Nepal",
		school: "Rastriya Rotary School",
		schoolLocation: "Manahari-7, Makawanpur",
	},
	currentChapter: {
		label: "South Korea",
		description:
			"A new place, a different rhythm, and another chapter still being written.",
	},
	socialLinks: [],
	contactEmail: "",
	updatedAt: "",
	createdAt: "",
};

export const dummyJourneyEntries = [
	{
		id: 1,
		title: "Manahari",
		slug: "manahari",
		chapter: "manahari" as const,
		entryType: "memory" as const,
		summary:
			"The earliest chapters were shaped by familiar roads, classrooms, and the routines of home.",
		story: richText(
			"The earliest chapters were shaped by familiar roads, classrooms, and the routines of home.",
		),
		yearLabel: "Early years",
		displayOrder: 1,
		featured: true,
		primaryImage: {
			url: placeholderImage(800, 600, "Manahari"),
			alt: "Manahari",
		},
		institution: "",
		location: "Manahari, Nepal",
		academicResult: undefined,
		startDate: undefined,
		endDate: undefined,
		updatedAt: "",
		createdAt: "",
	},
	{
		id: 2,
		title: "School Years",
		slug: "school-years",
		chapter: "school-years" as const,
		entryType: "education" as const,
		summary:
			"School years were less about a single milestone and more about learning how curiosity grows.",
		story: richText(
			"School years were less about a single milestone and more about learning how curiosity grows.",
		),
		yearLabel: "School",
		displayOrder: 2,
		featured: true,
		primaryImage: {
			url: placeholderImage(800, 600, "School"),
			alt: "School years",
		},
		institution: "",
		location: "Manahari, Nepal",
		academicResult: undefined,
		startDate: undefined,
		endDate: undefined,
		updatedAt: "",
		createdAt: "",
	},
	{
		id: 3,
		title: "SEE",
		slug: "see",
		chapter: "growing-years" as const,
		entryType: "milestone" as const,
		summary:
			"An important academic transition, but only one part of a much longer journey.",
		story: richText(
			"An important academic transition, but only one part of a much longer journey.",
		),
		yearLabel: "SEE",
		displayOrder: 3,
		featured: true,
		primaryImage: { url: placeholderImage(800, 600, "SEE"), alt: "SEE" },
		institution: "",
		location: "Manahari, Nepal",
		academicResult: undefined,
		startDate: undefined,
		endDate: undefined,
		updatedAt: "",
		createdAt: "",
	},
	{
		id: 4,
		title: "+2",
		slug: "plus-two",
		chapter: "growing-years" as const,
		entryType: "education" as const,
		summary:
			"The world began to feel a little wider, and the questions became different.",
		story: richText(
			"The world began to feel a little wider, and the questions became different.",
		),
		yearLabel: "+2",
		displayOrder: 4,
		featured: true,
		primaryImage: { url: placeholderImage(800, 600, "+2"), alt: "+2" },
		institution: "",
		location: "Manahari, Nepal",
		academicResult: undefined,
		startDate: undefined,
		endDate: undefined,
		updatedAt: "",
		createdAt: "",
	},
	{
		id: 5,
		title: "Leaving Home",
		slug: "leaving-home",
		chapter: "leaving-home" as const,
		entryType: "transition" as const,
		summary:
			"Eventually the journey moved beyond the places that had always felt familiar.",
		story: richText(
			"Eventually the journey moved beyond the places that had always felt familiar.",
		),
		yearLabel: "Leaving Home",
		displayOrder: 5,
		featured: true,
		primaryImage: {
			url: placeholderImage(800, 600, "Leaving Home"),
			alt: "Leaving home",
		},
		institution: "",
		location: "Manahari, Nepal",
		academicResult: undefined,
		startDate: undefined,
		endDate: undefined,
		updatedAt: "",
		createdAt: "",
	},
	{
		id: 6,
		title: "South Korea",
		slug: "south-korea",
		chapter: "south-korea" as const,
		entryType: "transition" as const,
		summary:
			"A different language, pace, and environment became part of everyday life.",
		story: richText(
			"A different language, pace, and environment became part of everyday life.",
		),
		yearLabel: "Korea",
		displayOrder: 6,
		featured: true,
		primaryImage: {
			url: placeholderImage(800, 600, "South Korea"),
			alt: "South Korea",
		},
		institution: "",
		location: "South Korea",
		academicResult: undefined,
		startDate: undefined,
		endDate: undefined,
		updatedAt: "",
		createdAt: "",
	},
	{
		id: 7,
		title: "Current Studies",
		slug: "current-studies",
		chapter: "still-writing" as const,
		entryType: "education" as const,
		summary: "The chapter is still unfolding.",
		story: richText("The chapter is still unfolding."),
		yearLabel: "Current",
		displayOrder: 7,
		featured: true,
		primaryImage: {
			url: placeholderImage(800, 600, "Current Studies"),
			alt: "Current studies",
		},
		institution: "",
		location: "South Korea",
		academicResult: undefined,
		startDate: undefined,
		endDate: undefined,
		updatedAt: "",
		createdAt: "",
	},
	{
		id: 8,
		title: "Open Journey",
		slug: "open-journey",
		chapter: "still-writing" as const,
		entryType: "memory" as const,
		summary: "The next chapters have not been written yet.",
		story: richText("The next chapters have not been written yet."),
		yearLabel: "Future",
		displayOrder: 8,
		featured: true,
		primaryImage: undefined,
		institution: "",
		location: "",
		academicResult: undefined,
		startDate: undefined,
		endDate: undefined,
		updatedAt: "",
		createdAt: "",
	},
];

export const dummyPoems = [
	{
		id: 1,
		title: "Sample Poem I",
		slug: "sample-poem-i",
		poemType: "poem" as const,
		language: "en" as const,
		excerpt: "Temporary excerpt for layout testing.",
		writtenAt: "",
		writtenLocation: "",
		featured: true,
		featuredOrder: 1,
		body: richText(
			"Temporary poem content used only to test typography, stanza spacing, and reading layout.\nAnother temporary line for spacing.\n\nA second stanza used only for visual testing.",
		),
		audioReading: undefined,
		updatedAt: "",
		createdAt: "",
	},
	{
		id: 2,
		title: "Sample Ghazal",
		slug: "sample-ghazal",
		poemType: "ghazal" as const,
		language: "en" as const,
		excerpt: "Temporary excerpt for layout testing.",
		writtenAt: "",
		writtenLocation: "",
		featured: true,
		featuredOrder: 2,
		body: richText(
			"Temporary poem content used only to test typography, stanza spacing, and reading layout.\nAnother temporary line for spacing.\n\nA second stanza used only for visual testing.",
		),
		audioReading: undefined,
		updatedAt: "",
		createdAt: "",
	},
	{
		id: 3,
		title: "Sample Poem II",
		slug: "sample-poem-ii",
		poemType: "poem" as const,
		language: "en" as const,
		excerpt: "Temporary excerpt for layout testing.",
		writtenAt: "",
		writtenLocation: "",
		featured: true,
		featuredOrder: 3,
		body: richText(
			"Temporary poem content used only to test typography, stanza spacing, and reading layout.\nAnother temporary line for spacing.\n\nA second stanza used only for visual testing.",
		),
		audioReading: undefined,
		updatedAt: "",
		createdAt: "",
	},
	{
		id: 4,
		title: "Sample Poem III",
		slug: "sample-poem-iii",
		poemType: "poem" as const,
		language: "en" as const,
		excerpt: "Temporary excerpt for layout testing.",
		writtenAt: "",
		writtenLocation: "",
		featured: false,
		featuredOrder: 4,
		body: richText(
			"Temporary poem content used only to test typography, stanza spacing, and reading layout.\nAnother temporary line for spacing.\n\nA second stanza used only for visual testing.",
		),
		audioReading: undefined,
		updatedAt: "",
		createdAt: "",
	},
	{
		id: 5,
		title: "Sample Ghazal II",
		slug: "sample-ghazal-ii",
		poemType: "ghazal" as const,
		language: "en" as const,
		excerpt: "Temporary excerpt for layout testing.",
		writtenAt: "",
		writtenLocation: "",
		featured: false,
		featuredOrder: 5,
		body: richText(
			"Temporary poem content used only to test typography, stanza spacing, and reading layout.\nAnother temporary line for spacing.\n\nA second stanza used only for visual testing.",
		),
		audioReading: undefined,
		updatedAt: "",
		createdAt: "",
	},
];

export const dummyGalleryItems = [
	{
		id: 1,
		title: "Manahari",
		category: "manahari" as const,
		location: "Manahari",
		capturedAt: "",
		caption: "Temporary image for layout testing.",
		quoteOrThought: "",
		featured: true,
		displayOrder: 1,
		image: { url: placeholderImage(600, 800, "Manahari"), alt: "Manahari" },
		relatedPoem: undefined,
		updatedAt: "",
		createdAt: "",
	},
	{
		id: 2,
		title: "School",
		category: "school" as const,
		location: "Manahari",
		capturedAt: "",
		caption: "Temporary image for layout testing.",
		quoteOrThought: "",
		featured: true,
		displayOrder: 2,
		image: { url: placeholderImage(800, 600, "School"), alt: "School" },
		relatedPoem: undefined,
		updatedAt: "",
		createdAt: "",
	},
	{
		id: 3,
		title: "Ordinary Day",
		category: "places" as const,
		location: "Manahari",
		capturedAt: "",
		caption: "Gallery composition placeholder.",
		quoteOrThought: "",
		featured: true,
		displayOrder: 3,
		image: {
			url: placeholderImage(800, 600, "Ordinary Day"),
			alt: "Ordinary day",
		},
		relatedPoem: undefined,
		updatedAt: "",
		createdAt: "",
	},
	{
		id: 4,
		title: "South Korea",
		category: "korea" as const,
		location: "South Korea",
		capturedAt: "",
		caption: "Temporary image for layout testing.",
		quoteOrThought: "",
		featured: true,
		displayOrder: 4,
		image: {
			url: placeholderImage(800, 600, "South Korea"),
			alt: "South Korea",
		},
		relatedPoem: undefined,
		updatedAt: "",
		createdAt: "",
	},
	{
		id: 5,
		title: "Friends",
		category: "friends" as const,
		location: "South Korea",
		capturedAt: "",
		caption: "Gallery composition placeholder.",
		quoteOrThought: "",
		featured: true,
		displayOrder: 5,
		image: { url: placeholderImage(600, 800, "Friends"), alt: "Friends" },
		relatedPoem: undefined,
		updatedAt: "",
		createdAt: "",
	},
	{
		id: 6,
		title: "Ordinary Days",
		category: "places" as const,
		location: "Manahari",
		capturedAt: "",
		caption: "Temporary image for layout testing.",
		quoteOrThought: "",
		featured: true,
		displayOrder: 6,
		image: {
			url: placeholderImage(600, 900, "Ordinary Days"),
			alt: "Ordinary days",
		},
		relatedPoem: undefined,
		updatedAt: "",
		createdAt: "",
	},
];

export const dummyNotebookEntries = [
	{
		id: 1,
		title: "Observation I",
		slug: "observation-i",
		content: "Some days are remembered because nothing extraordinary happened.",
		language: "en" as const,
		entryDate: "2024-01-15",
		location: "Manahari",
		featured: true,
		image: undefined,
		updatedAt: "",
		createdAt: "",
	},
	{
		id: 2,
		title: "Observation II",
		slug: "observation-ii",
		content: "A place changes slowly when you begin to call it familiar.",
		language: "en" as const,
		entryDate: "2024-03-10",
		location: "South Korea",
		featured: true,
		image: undefined,
		updatedAt: "",
		createdAt: "",
	},
	{
		id: 3,
		title: "Observation III",
		slug: "observation-iii",
		content: "Distance has a way of making small memories feel larger.",
		language: "en" as const,
		entryDate: "2024-06-22",
		location: "South Korea",
		featured: true,
		image: undefined,
		updatedAt: "",
		createdAt: "",
	},
];

export const dummySiteSettings = {
	id: 1,
	siteName: "Bikash Baniya",
	siteDescription:
		"The personal journey, poetry and photographs of Bikash Baniya.",
	defaultSocialImage: undefined,
	featureFlags: {
		customCursor: true,
	},
	seoDefaults: {
		metaTitle: "Bikash Baniya",
		metaDescription:
			"The personal journey, poetry and photographs of Bikash Baniya.",
		socialImage: undefined,
	},
	updatedAt: "",
	createdAt: "",
};
