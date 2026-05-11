import { useEffect, useState } from "react";

interface WallPaperHit {
    id: number;
    webformatURL: string;
    tags: string;
    userImageURL: string;
    user: string;
    views: number;
    downloads: number;
}

export default function HomePage() {
    const [allHits, setAllHits] = useState<WallPaperHit[]>([]);
    const [loading, setLoading] = useState(true);
    const [liked, setLiked] = useState<Set<number>>(new Set());
    const [query, setQuery] = useState('');

    useEffect(() => {
        fetchWallpapers('wallpaper');
    }, []);

    const fetchWallpapers = async (searchQuery: string) => {
        setLoading(true);
        const apiKey = "55640430-9a37a6661afc6a98888c358fb";
        const api = `https://pixabay.com/api/?key=${apiKey}&q=${encodeURIComponent(searchQuery)}&per_page=50&safesearch=true&image_type=photo`;
        try {
            const res = await fetch(api);
            const data = await res.json();
            setAllHits(data.hits);
        } catch (error) {
            console.error("Failed to fetch wallpapers", error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = () => {
        if (query.trim()) fetchWallpapers(query.trim());
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') handleSearch();
    };

    const toggleLike = (id: number) => {
        setLiked(prev => {
            const next = new Set(prev);
            next.has(id) ? next.delete(id) : next.add(id);
            return next;
        });
    };

    const trending = ['Neon City', 'Dark Forest', 'Galaxy', 'Minimal', 'Ocean', 'Abstract'];

    return (
        <div className="min-h-screen bg-[#050508] text-white">

            {/* ── HERO ── */}
            <div className="relative min-h-[92vh] flex flex-col items-center justify-center overflow-hidden pt-20">

                {/* Animated background orbs */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-violet-600/20 rounded-full blur-[120px] animate-pulse" />
                    <div className="absolute top-[10%] right-[-10%] w-[500px] h-[500px] bg-fuchsia-600/15 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
                    <div className="absolute bottom-[-10%] left-[30%] w-[400px] h-[400px] bg-pink-600/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }} />
                    {/* Grid overlay */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
                </div>

                <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">

                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 bg-white/[0.06] border border-white/[0.1] rounded-full px-4 py-2 mb-8">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-white/70 text-xs font-medium tracking-widest uppercase">2026 Edition · 2.7M+ Wallpapers</span>
                    </div>

                    {/* Heading */}
                    <h1 className="text-5xl sm:text-6xl md:text-8xl font-black leading-[0.9] tracking-tight mb-6">
                        <span className="text-white">Find Your</span>
                        <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400">
                            Perfect Wall
                        </span>
                    </h1>

                    <p className="text-white/40 text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
                        Millions of stunning, free high-resolution wallpapers curated for every screen.
                    </p>

                    {/* Search Box */}
                    <div className="relative max-w-2xl mx-auto mb-8">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600 rounded-2xl blur opacity-30" />
                        <div className="relative flex items-center bg-[#0e0e14] border border-white/[0.1] rounded-2xl px-5 py-4 gap-3">
                            <svg className="w-5 h-5 text-white/30 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <input
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="Search wallpapers — nature, space, neon city..."
                                className="flex-1 bg-transparent text-white text-sm outline-none placeholder-white/25"
                            />
                            <button
                                onClick={handleSearch}
                                className="relative flex items-center gap-2 text-white text-sm font-bold px-6 py-2.5 rounded-xl overflow-hidden group shrink-0"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600" />
                                <div className="absolute inset-0 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                <span className="relative">Search</span>
                                <svg className="relative w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Trending tags */}
                    <div className="flex flex-wrap justify-center gap-2 mb-12">
                        <span className="text-white/30 text-xs font-medium self-center">Trending:</span>
                        {trending.map((tag) => (
                            <button
                                key={tag}
                                onClick={() => { setQuery(tag); fetchWallpapers(tag); }}
                                className="text-white/50 hover:text-white bg-white/[0.05] hover:bg-white/10 border border-white/[0.08] hover:border-violet-500/50 px-3 py-1.5 rounded-full text-xs font-medium transition-all"
                            >
                                {tag}
                            </button>
                        ))}
                    </div>

                    {/* Stats */}
                    <div className="flex justify-center gap-10">
                        {[['2.7M+', 'Free Images'], ['180K+', 'Downloads'], ['4K', 'Resolution'], ['100%', 'Free']].map(([val, label]) => (
                            <div key={label} className="text-center">
                                <div className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50">{val}</div>
                                <div className="text-[11px] text-white/30 uppercase tracking-widest mt-0.5">{label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
                    <span className="text-white/20 text-xs tracking-widest uppercase">Scroll</span>
                    <svg className="w-4 h-4 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
            </div>

            {/* ── GALLERY ── */}
            <main className="max-w-[1700px] mx-auto px-4 sm:px-6 py-16">

                {/* Section header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h2 className="text-2xl font-black text-white">
                            {query ? `"${query}"` : "Editor's Pick"}
                        </h2>
                        <p className="text-white/30 text-sm mt-1">{allHits.length} wallpapers found</p>
                    </div>
                    <div className="flex items-center gap-2 bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-2 text-white/40 text-sm">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
                        </svg>
                        Most Popular
                    </div>
                </div>

                {/* Grid */}
                {loading ? (
                    <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 2xl:columns-5 gap-4 space-y-4">
                        {Array.from({ length: 15 }).map((_, n) => (
                            <div key={n} className={`break-inside-avoid rounded-2xl bg-white/[0.04] animate-pulse ${n % 4 === 0 ? 'h-80' : n % 4 === 1 ? 'h-56' : n % 4 === 2 ? 'h-96' : 'h-64'}`} />
                        ))}
                    </div>
                ) : allHits.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-32 text-center">
                        <div className="w-20 h-20 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center mb-4">
                            <svg className="w-8 h-8 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        <p className="text-white/30 text-lg font-medium">No results found</p>
                        <p className="text-white/20 text-sm mt-1">Try a different keyword</p>
                    </div>
                ) : (
                    <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 2xl:columns-5 gap-4 space-y-4">
                        {allHits.map((wallpaper) => (
                            <div
                                key={wallpaper.id}
                                className="break-inside-avoid group relative rounded-2xl overflow-hidden bg-white/[0.03] border border-white/[0.06] hover:border-violet-500/40 transition-all duration-500 cursor-pointer"
                            >
                                <img
                                    src={wallpaper.webformatURL}
                                    alt={wallpaper.tags}
                                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                                    loading="lazy"
                                />

                                {/* Hover overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-400 flex flex-col justify-between p-4">

                                    {/* Top */}
                                    <div className="flex justify-between items-start">
                                        <span className="bg-black/50 backdrop-blur-md text-white/70 text-[10px] font-medium px-2.5 py-1 rounded-lg border border-white/10 truncate max-w-[130px]">
                                            {wallpaper.tags.split(',')[0].trim()}
                                        </span>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); toggleLike(wallpaper.id); }}
                                            className={`p-2 rounded-xl backdrop-blur-md border transition-all ${liked.has(wallpaper.id) ? 'bg-red-500/20 border-red-500/40' : 'bg-black/40 border-white/10 hover:bg-black/60'}`}
                                        >
                                            <svg className={`w-4 h-4 transition-all ${liked.has(wallpaper.id) ? 'fill-red-400 stroke-red-400' : 'fill-none stroke-white'}`} viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                            </svg>
                                        </button>
                                    </div>

                                    {/* Bottom */}
                                    <div className="flex items-center justify-between gap-2">
                                        <div className="flex items-center gap-2 min-w-0">
                                            <img
                                                src={wallpaper.userImageURL || `https://ui-avatars.com/api/?name=${wallpaper.user}&background=7c3aed&color=fff&size=64`}
                                                className="w-7 h-7 rounded-full border border-white/20 object-cover shrink-0"
                                                alt={wallpaper.user}
                                            />
                                            <span className="text-white/80 text-xs font-medium truncate">{wallpaper.user}</span>
                                        </div>
                                        <a
                                            href={wallpaper.webformatURL}
                                            download
                                            target="_blank"
                                            rel="noreferrer"
                                            onClick={(e) => e.stopPropagation()}
                                            className="relative flex items-center gap-1.5 text-white text-xs font-bold px-3 py-2 rounded-xl overflow-hidden shrink-0 group/btn"
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-fuchsia-600" />
                                            <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-fuchsia-500 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                                            <svg className="relative w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                            </svg>
                                            <span className="relative">Save</span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Load More */}
                {!loading && allHits.length > 0 && (
                    <div className="flex justify-center mt-16">
                        <button
                            onClick={() => fetchWallpapers(query.trim() || 'wallpaper')}
                            className="group relative flex items-center gap-3 text-white font-bold px-10 py-4 rounded-2xl overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-white/[0.06] border border-white/[0.1] rounded-2xl" />
                            <div className="absolute inset-0 bg-gradient-to-r from-violet-600/20 to-fuchsia-600/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                            <svg className="relative w-5 h-5 text-violet-400 group-hover:rotate-180 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                            <span className="relative text-white/70 group-hover:text-white transition-colors">Load More Wallpapers</span>
                        </button>
                    </div>
                )}
            </main>

            {/* ── FOOTER ── */}
            <footer className="border-t border-white/[0.06] mt-20">
                <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-500 flex items-center justify-center">
                            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M4 5a1 1 0 011-1h4a1 1 0 011 1v5a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 14a1 1 0 011-1h4a1 1 0 011 1v5a1 1 0 01-1 1H5a1 1 0 01-1-1v-5zm10-2a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1v-7z" />
                            </svg>
                        </div>
                        <span className="text-white font-black text-lg">Wall<span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-400">Scape</span></span>
                    </div>
                    <p className="text-white/20 text-sm">© 2026 WallScape · Free HD Wallpapers · Powered by Pixabay</p>
                    <div className="flex gap-4 text-white/30 text-sm">
                        {['Privacy', 'Terms', 'Contact'].map(l => (
                            <a key={l} href="/" className="hover:text-white/60 transition-colors">{l}</a>
                        ))}
                    </div>
                </div>
            </footer>
        </div>
    );
}
