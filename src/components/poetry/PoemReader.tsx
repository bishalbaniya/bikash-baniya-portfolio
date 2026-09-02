"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Feather, BookOpen, X } from "lucide-react";
import { LanguageSwitch } from "./LanguageSwitch";
import { PoemAudioPlayer } from "@/components/audio/PoemAudioPlayer";
import type { Poem } from "@/lib/types/database";

interface PoemReaderProps {
	poem: Poem;
	previous?: Poem | null;
	next?: Poem | null;
}

const LANGUAGE_LABELS: Record<string, string> = {
	ne: "नेपाली",
	en: "English",
	hi: "Hindi",
	ko: "한국어",
	ja: "日本語",
	mixed: "Mixed",
};

function getLanguageLabel(code: string): string {
	return LANGUAGE_LABELS[code] || code.toUpperCase();
}

export function PoemReader({ poem, previous, next }: PoemReaderProps) {
	const [selectedLanguage, setSelectedLanguage] = useState<string>(
		poem.language || "en",
	);
	const [readingMode, setReadingMode] = useState(false);

	// Parse translations if present
	const translations =
		(poem.translations as Record<
			string,
			{
				title: string;
				content?: string | null;
				first_line?: string | null;
				full_poem?: string | null;
				audio_url?: string | null;
				written_location?: string | null;
			}
		> | null) || null;

	// Build available languages — primary + any translation with real content
	const availableLanguages: Array<{ code: string; label: string }> = [
		{ code: poem.language || "en", label: getLanguageLabel(poem.language || "en") },
	];
	if (translations) {
		for (const [code, data] of Object.entries(translations)) {
			if (code !== poem.language && (data?.title || data?.content || data?.full_poem)) {
				availableLanguages.push({ code, label: getLanguageLabel(code) });
			}
		}
	}

	// Resolve active language content & audio
	const isOriginalLanguage = selectedLanguage === poem.language;
	const activeTranslation = translations ? translations[selectedLanguage] : null;
	const currentTitle = (!isOriginalLanguage && activeTranslation?.title) || poem.title;
	const currentFullPoem =
		(!isOriginalLanguage && (activeTranslation?.content || activeTranslation?.full_poem)) ||
		poem.full_poem;
	const currentFirstLine =
		(!isOriginalLanguage && activeTranslation?.first_line) || poem.first_line;

	// Audio: for the selected language, check translation audio first, then original if same language
	const currentAudioUrl: string | null = isOriginalLanguage
		? poem.audio_url || null
		: activeTranslation?.audio_url || null;

	const isNepali = selectedLanguage === "ne";

	// Split poem into stanzas
	const stanzas = currentFullPoem
		? currentFullPoem.split(/\n\s*\n/).filter((s) => s.trim().length > 0)
		: [currentFirstLine || ""];

	const showLanguageSwitch = availableLanguages.length > 1;

	return (
		<div
			className={`bg-poetry-bg text-poetry-text min-h-screen transition-all duration-500 ${
				readingMode ? "py-12 sm:py-16 md:py-20" : "py-6 sm:py-10 md:py-14"
			}`}
		>
			{/* Reading Mode — Floating Exit Button */}
			<AnimatePresence>
				{readingMode && (
					<motion.button
						initial={{ opacity: 0, y: -8 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -8 }}
						transition={{ duration: 0.25 }}
						type="button"
						onClick={() => setReadingMode(false)}
						aria-label="Exit reading mode"
						className="fixed top-5 right-5 z-50 inline-flex items-center gap-1.5 rounded-full border border-poetry-border/80 bg-poetry-elevated/90 backdrop-blur-sm px-3.5 py-1.5 text-xs font-sans font-medium text-poetry-muted hover:text-poetry-text hover:border-poetry-accent transition-all shadow-soft cursor-pointer"
					>
						<X className="h-3 w-3" />
						<span>Exit</span>
					</motion.button>
				)}
			</AnimatePresence>

			<div className="mx-auto max-w-6xl lg:max-w-7xl px-6 sm:px-8 md:px-12 space-y-8 sm:space-y-10">
				{/* Navigation & Reading Mode Toggle — hidden in reading mode */}
				<AnimatePresence>
					{!readingMode && (
						<motion.div
							initial={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							transition={{ duration: 0.2 }}
							className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
						>
							<Link
								href="/poetry"
								prefetch={true}
								className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-poetry-muted hover:text-poetry-text transition-colors font-sans"
								aria-label="Back to poetry collection"
							>
								<ArrowLeft className="h-3.5 w-3.5" />
								<span>Poetry Collection</span>
							</Link>

							<div className="flex items-center gap-3 flex-wrap">
								{/* Reading Mode Toggle */}
								<button
									type="button"
									onClick={() => setReadingMode(true)}
									aria-label="Enter reading mode"
									title="Reading mode — focused view"
									className="inline-flex items-center gap-1.5 rounded-full border border-poetry-border/70 bg-poetry-elevated/60 px-3 py-1 text-xs font-sans font-medium text-poetry-muted hover:text-poetry-accent hover:border-poetry-accent/60 transition-all cursor-pointer"
								>
									<BookOpen className="h-3.5 w-3.5" />
									<span className="hidden sm:inline">Reading Mode</span>
								</button>

								{/* Language Switch — only when multiple langs available */}
								{showLanguageSwitch && (
									<LanguageSwitch
										currentLanguage={selectedLanguage}
										availableLanguages={availableLanguages}
										onLanguageChange={(lang) => setSelectedLanguage(lang)}
									/>
								)}
							</div>
						</motion.div>
					)}
				</AnimatePresence>

				{/* 2-Column Grid — collapsed in reading mode */}
				<div
					className={`grid grid-cols-1 gap-10 lg:gap-16 items-start ${
						readingMode ? "" : "lg:grid-cols-12"
					}`}
				>
					{/* LEFT: Title, Stanzas, Signature */}
					<motion.div
						key={selectedLanguage}
						initial={{ opacity: 0, y: 12 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.4, ease: "easeOut" }}
						className={`space-y-6 sm:space-y-8 ${
							readingMode ? "max-w-2xl mx-auto" : "lg:col-span-8"
						}`}
					>
						<div className="space-y-3">
							<h1
								className={`text-poetry-text font-normal tracking-tight leading-[1.18] transition-all duration-500 ${
									readingMode
										? "text-4xl sm:text-5xl md:text-6xl"
										: "text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem]"
								} ${isNepali ? "font-devanagari font-medium" : "font-display"}`}
							>
								{currentTitle}
							</h1>
						</div>

						{/* Poem Body */}
						<article
							data-cursor="poetry"
							className={`space-y-6 sm:space-y-8 pt-2 border-l-2 border-poetry-accent/25 transition-all duration-500 ${
								readingMode ? "pl-6 sm:pl-8" : "pl-4 sm:pl-6"
							}`}
						>
							{stanzas.map((stanza, idx) => (
								<div
									key={idx}
									className={`space-y-2 whitespace-pre-line text-poetry-text transition-all duration-500 ${
										readingMode ? "text-xl sm:text-2xl leading-[1.8]" : ""
									} ${isNepali ? "poem-reading-stanza ne" : "poem-reading-stanza"}`}
								>
									{stanza}
								</div>
							))}
						</article>

						{/* Signature */}
						<div className="pt-6 flex items-baseline justify-between text-xs text-poetry-muted font-sans italic max-w-xl">
							<span>— Bikash Baniya</span>
						</div>
					</motion.div>

					{/* RIGHT: Audio — hidden in reading mode */}
					{!readingMode && (
						<motion.aside
							initial={{ opacity: 0, y: 16 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
							className="lg:col-span-4 lg:sticky lg:top-24 space-y-6"
						>
							<motion.div
								key={`audio-${selectedLanguage}`}
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{ duration: 0.3 }}
							>
								{currentAudioUrl ? (
									<div className="rounded-2xl border border-poetry-border/80 bg-poetry-elevated p-5 sm:p-6 shadow-soft space-y-4">
										<div className="flex items-center justify-between">
											<span className="text-[11px] font-sans font-medium uppercase tracking-widest text-poetry-accent flex items-center gap-1.5">
												<Feather className="h-3.5 w-3.5" />
												<span>Listen</span>
											</span>
											<span className="text-xs text-poetry-muted font-sans font-medium">
												{isNepali ? "नेपाली वाचन" : getLanguageLabel(selectedLanguage)}
											</span>
										</div>
										<PoemAudioPlayer
											key={`${selectedLanguage}-${currentAudioUrl}`}
											audioUrl={currentAudioUrl}
											title={currentTitle}
											className="w-full border-poetry-border bg-poetry-bg shadow-none"
										/>
									</div>
								) : (
									<div className="rounded-2xl border border-poetry-border/40 bg-poetry-elevated/40 p-5 text-center space-y-1.5">
										<Feather className="h-4 w-4 text-poetry-accent/40 mx-auto" />
										<p className="text-xs text-poetry-muted font-sans italic">
											{getLanguageLabel(selectedLanguage)} recording coming soon.
										</p>
									</div>
								)}
							</motion.div>
						</motion.aside>
					)}
				</div>

				{/* Prev / Next — hidden in reading mode */}
				{!readingMode && (
					<nav
						aria-label="Poem navigation"
						className="grid grid-cols-2 gap-4 pt-8 text-xs font-sans"
					>
						{previous ? (
							<Link
								href={`/poetry/${previous.slug}`}
								prefetch={true}
								className="group flex flex-col gap-1 text-left p-4 sm:p-5 rounded-xl border border-poetry-border bg-poetry-elevated hover:border-poetry-accent transition-all shadow-soft"
								aria-label={`Previous poem: ${previous.title}`}
							>
								<span className="text-[10px] uppercase tracking-wider text-poetry-muted">
									← Previous Verse
								</span>
								<span className="font-display text-sm sm:text-base font-medium text-poetry-text group-hover:text-poetry-accent truncate">
									{previous.title}
								</span>
							</Link>
						) : (
							<div />
						)}

						{next ? (
							<Link
								href={`/poetry/${next.slug}`}
								prefetch={true}
								className="group flex flex-col gap-1 text-right p-4 sm:p-5 rounded-xl border border-poetry-border bg-poetry-elevated hover:border-poetry-accent transition-all shadow-soft"
								aria-label={`Next poem: ${next.title}`}
							>
								<span className="text-[10px] uppercase tracking-wider text-poetry-muted">
									Next Verse →
								</span>
								<span className="font-display text-sm sm:text-base font-medium text-poetry-text group-hover:text-poetry-accent truncate">
									{next.title}
								</span>
							</Link>
						) : (
							<div />
						)}
					</nav>
				)}
			</div>
		</div>
	);
}
