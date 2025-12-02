"use client";

import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import useSWR from 'swr';
import {
	MagnifyingGlassIcon,
	HomeIcon,
	GlobeAltIcon,
	UserIcon,
	BookmarkIcon,
	HeartIcon,
	ShareIcon,
	ArrowTopRightOnSquareIcon
} from '@heroicons/react/24/outline';
import clsx from 'classnames';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000';

const fetcher = (url: string) => fetch(url).then((r) => r.json());

type Article = {
	title: string;
	description: string;
	url: string;
	urlToImage?: string;
	source?: { name?: string };
	author?: string;
	publishedAt?: string;
};

const tabs = [
	{ key: 'technology', label: 'Tech & Science' },
	{ key: 'business', label: 'Finance' },
	{ key: 'entertainment', label: 'Arts & Culture' },
	{ key: 'sports', label: 'Sports' },
];

export default function HomePage() {
	const [activeTab, setActiveTab] = useState<string>('technology');
	const [page, setPage] = useState<number>(1);
	const [articles, setArticles] = useState<Article[]>([]);

	const { data: newsData } = useSWR(
		`${API_BASE}/api/news?category=${activeTab}&page=${page}&pageSize=10`,
		fetcher,
		{ keepPreviousData: true }
	);

	useEffect(() => {
		if (newsData?.articles) {
			setArticles((prev) => (page === 1 ? newsData.articles : [...prev, ...newsData.articles]));
		}
	}, [newsData, page]);

	useEffect(() => {
		setPage(1);
	}, [activeTab]);

	const headline = useMemo(() => articles[0], [articles]);

	return (
		<div className="min-h-screen flex flex-col bg-background text-white font-sans selection:bg-primary/30">
			<Header activeTab={activeTab} setActiveTab={setActiveTab} />

			<main className="flex-1 px-4 pb-24 pt-2 max-w-3xl mx-auto w-full">

				{/* Action Buttons Row */}
				<div className="flex items-center gap-2 mb-6 overflow-x-auto no-scrollbar">
					<ActionButton icon={BookmarkIcon} label="Save" />
					<ActionButton icon={ShareIcon} label="Share" />
					<ActionButton icon={HeartIcon} label="Like" />
				</div>

				{headline && (
					<FeaturedCard article={headline} />
				)}

				{/* List of other articles could go here, but the image focuses on one main immersive view. 
            We'll keep the list below for functionality but style it minimally. */}
				<div className="mt-8 space-y-6">
					{articles.slice(1).map((article) => (
						<MinimalCard key={article.url} article={article} />
					))}
				</div>

				<div className="flex justify-center pt-8">
					<button
						onClick={() => setPage(p => p + 1)}
						className="text-sm text-muted hover:text-white transition-colors"
					>
						Load more articles
					</button>
				</div>
			</main>

			<BottomNav />
		</div>
	);
}

function Header({ activeTab, setActiveTab }: { activeTab: string; setActiveTab: (t: string) => void }) {
	return (
		<header className="sticky top-0 z-30 bg-background/95 backdrop-blur-sm pt-4 pb-2 px-4 max-w-3xl mx-auto w-full">
			<div className="flex items-center justify-between mb-4">
				<div className="flex items-baseline gap-2">
					<h1 className="text-2xl font-bold tracking-tight text-white">V_Mach</h1>
					<span className="text-xs text-muted font-medium">by Mach_Infinity</span>
				</div>
				<div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center overflow-hidden">
					{/* Placeholder for user avatar */}
					<UserIcon className="w-5 h-5 text-white/70" />
				</div>
			</div>

			<div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
				{tabs.map((t) => (
					<button
						key={t.key}
						onClick={() => setActiveTab(t.key)}
						className={clsx(
							'px-4 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap',
							t.key === activeTab
								? 'bg-[#0ea5e9] text-white shadow-[0_0_15px_rgba(14,165,233,0.3)]'
								: 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
						)}
					>
						{t.label}
					</button>
				))}
			</div>
		</header>
	);
}

function ActionButton({ icon: Icon, label }: { icon: any; label: string }) {
	return (
		<button className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#1e293b] hover:bg-[#334155] transition-colors text-sm font-medium text-white/80">
			<Icon className="w-4 h-4" />
			<span>{label}</span>
		</button>
	)
}

function FeaturedCard({ article }: { article: Article }) {
	return (
		<a href={article.url} target="_blank" className="block group relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10">
			{article.urlToImage ? (
				<>
					<Image
						src={article.urlToImage}
						alt={article.title}
						fill
						className="object-cover transition-transform duration-700 group-hover:scale-105"
					/>
					<div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
				</>
			) : (
				<div className="absolute inset-0 bg-white/5" />
			)}

			<div className="absolute bottom-0 left-0 right-0 p-6">
				<div className="flex items-center gap-2 mb-3">
					{article.source?.name && (
						<span className="px-2 py-0.5 rounded bg-white/20 backdrop-blur text-[10px] font-bold uppercase tracking-wider text-white">
							{article.source.name}
						</span>
					)}
				</div>
				<h2 className="text-3xl font-bold leading-tight mb-2 text-white drop-shadow-lg">
					{article.title}
				</h2>
				<p className="text-white/80 line-clamp-2 text-sm max-w-xl">
					{article.description}
				</p>
			</div>
		</a>
	);
}

function MinimalCard({ article }: { article: Article }) {
	return (
		<a href={article.url} target="_blank" className="flex gap-4 items-start group">
			<div className="flex-1">
				<div className="flex items-center gap-2 mb-1 text-xs text-muted">
					<span>{article.source?.name}</span>
					<span>•</span>
					<span>{new Date(article.publishedAt || '').toLocaleDateString()}</span>
				</div>
				<h3 className="font-semibold text-white/90 group-hover:text-[#0ea5e9] transition-colors line-clamp-2">
					{article.title}
				</h3>
			</div>
			{article.urlToImage && (
				<div className="relative w-24 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-white/5">
					<Image src={article.urlToImage} alt="" fill className="object-cover" />
				</div>
			)}
		</a>
	)
}

function BottomNav() {
	return (
		<nav className="fixed bottom-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-md border-t border-white/5 pb-safe">
			<div className="flex items-center justify-between px-8 py-4 max-w-3xl mx-auto">

				{/* Search (Left) */}
				<button className="flex flex-col items-center gap-1 group">
					<MagnifyingGlassIcon className="w-6 h-6 text-white/50 group-hover:text-white transition-colors" />
					<span className="text-[10px] font-medium text-white/50 group-hover:text-white">Search</span>
				</button>

				{/* Home (Center - Active) */}
				<button className="flex flex-col items-center gap-1">
					<HomeIcon className="w-6 h-6 text-[#0ea5e9]" />
					<div className="w-1 h-1 rounded-full bg-[#0ea5e9] mt-1" />
				</button>

				{/* Discover (Right) */}
				<button className="flex flex-col items-center gap-1 group">
					<GlobeAltIcon className="w-6 h-6 text-white/50 group-hover:text-white transition-colors" />
					<span className="text-[10px] font-medium text-white/50 group-hover:text-white">Discover</span>
				</button>

			</div>
		</nav>
	);
}