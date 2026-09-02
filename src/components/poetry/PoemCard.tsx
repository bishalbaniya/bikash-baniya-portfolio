"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import type { Poem } from "@/lib/types/database";

interface PoemCardProps {
	poem: Poem;
	index?: number;
}

export function PoemCard({ poem, index = 0 }: PoemCardProps) {
	const isNepali = poem.language === "ne";
	const isOdd = index % 2 === 1;
	const formattedNumber = String(index + 1).padStart(2, "0");

	/* ----------------------------------------------------
     Content Block (Title, First Line)
  ---------------------------------------------------- */
	const PoemContentBlock = (
		<div className={`space-y-3 flex-1 ${isOdd ? "sm:text-right" : "sm:text-left"}`}>
			<Link
				href={`/poetry/${poem.slug}`}
				prefetch={true}
				className="group/title block space-y-2"
			>
				<h2
					className={`text-2xl sm:text-3xl lg:text-[2.25rem] text-poetry-text tracking-tight group-hover/title:text-poetry-accent transition-colors ${
						isNepali ? "font-devanagari nepali-title-weight" : "font-display font-normal italic"
					}`}
				>
					{poem.title}
				</h2>

				{poem.first_line && (
					<p
						className={`text-base sm:text-lg text-poetry-muted leading-relaxed italic max-w-xl ${
							isOdd ? "sm:ml-auto" : ""
						} ${
							isNepali ? "font-devanagari font-light" : "font-display"
						}`}
					>
						&ldquo;{poem.first_line}&rdquo;
					</p>
				)}
			</Link>
		</div>
	);

	/* ----------------------------------------------------
     Meta Block (Number + Read CTA)
  ---------------------------------------------------- */
	const PoemMetaBlock = (
		<div
			className={`space-y-4 shrink-0 sm:w-48 ${isOdd ? "sm:text-left" : "sm:text-right"}`}
		>
			<div
				className={`flex items-center gap-3 ${isOdd ? "justify-start" : "justify-start sm:justify-end"}`}
			>
				<span className="font-display text-2xl tracking-widest text-poetry-accent font-semibold">
					{formattedNumber}
				</span>
			</div>

			{/* Read CTA */}
			<div
				className={`pt-1 flex items-center gap-3 ${isOdd ? "justify-start" : "justify-start sm:justify-end"}`}
			>
				<Link
					href={`/poetry/${poem.slug}`}
					prefetch={true}
					className="inline-flex items-center gap-1.5 rounded-full border border-poetry-accent/30 bg-poetry-bg px-4 py-1.5 text-xs font-sans font-medium uppercase tracking-wider text-poetry-accent hover:border-poetry-accent hover:bg-poetry-accent/10 transition-all shadow-sm"
				>
					<span>Read</span>
					<ArrowRight className="h-3 w-3" />
				</Link>
			</div>
		</div>
	);

	return (
		<ScrollReveal
			delay={index * 50}
			className="py-8 sm:py-10 transition-all rounded-2xl p-6 sm:p-8 md:p-10 bg-poetry-elevated/70 border border-poetry-border/30 hover:border-poetry-border/70 hover:bg-poetry-elevated"
		>
			<article className="relative">
				{/* Mobile View */}
				<div className="flex flex-col sm:hidden space-y-4">
					<div className="flex items-center justify-between">
						<span className="font-display text-xl tracking-widest text-poetry-accent font-semibold">
							{formattedNumber}
						</span>
					</div>

					<Link
						href={`/poetry/${poem.slug}`}
						prefetch={true}
						className="space-y-2 block"
					>
						<h2
							className={`text-2xl text-poetry-text tracking-tight ${
								isNepali ? "font-devanagari nepali-title-weight" : "font-display font-normal italic"
							}`}
						>
							{poem.title}
						</h2>

						{poem.first_line && (
							<p
								className={`text-sm text-poetry-muted leading-relaxed italic ${
									isNepali ? "font-devanagari font-light" : "font-display"
								}`}
							>
								&ldquo;{poem.first_line}&rdquo;
							</p>
						)}
					</Link>

					<div className="pt-2">
						<Link
							href={`/poetry/${poem.slug}`}
							prefetch={true}
							className="inline-flex items-center gap-1.5 rounded-full border border-poetry-accent/30 bg-poetry-bg px-4 py-1.5 text-xs font-sans font-medium uppercase tracking-wider text-poetry-accent hover:border-poetry-accent hover:bg-poetry-accent/10 transition-all shadow-sm"
						>
							<span>Read</span>
							<ArrowRight className="h-3 w-3" />
						</Link>
					</div>
				</div>

				{/* Desktop View: Wide Asymmetric Alternating Layout */}
				<div className="hidden sm:flex items-start justify-between gap-10 md:gap-16">
					{isOdd ? (
						<>
							{PoemMetaBlock}
							{PoemContentBlock}
						</>
					) : (
						<>
							{PoemContentBlock}
							{PoemMetaBlock}
						</>
					)}
				</div>
			</article>
		</ScrollReveal>
	);
}
