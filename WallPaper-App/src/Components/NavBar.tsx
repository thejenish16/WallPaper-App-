import { useState } from 'react';

export default function NavBar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50">
            <div className="bg-[#050508]/80 backdrop-blur-2xl border-b border-white/[0.06]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">

                        {/* Logo */}
                        <a href="/" className="flex items-center gap-3 group">
                            <div className="relative w-9 h-9">
                                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-500 blur-sm opacity-70 group-hover:opacity-100 transition-opacity" />
                                <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-500 flex items-center justify-center">
                                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M4 5a1 1 0 011-1h4a1 1 0 011 1v5a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 14a1 1 0 011-1h4a1 1 0 011 1v5a1 1 0 01-1 1H5a1 1 0 01-1-1v-5zm10-2a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1v-7z" />
                                    </svg>
                                </div>
                            </div>
                            <span className="text-white font-black text-xl tracking-tight">
                                Wall<span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400">Scape</span>
                            </span>
                        </a>

                        {/* Desktop Links */}
                        <div className="hidden md:flex items-center gap-1 bg-white/[0.04] border border-white/[0.08] rounded-2xl px-2 py-1.5">
                            {['Home', 'Trending', 'Collections', 'Explore'].map((link) => (
                                <a key={link} href="/"
                                    className="text-white/50 hover:text-white px-4 py-1.5 rounded-xl text-sm font-medium transition-all hover:bg-white/10">
                                    {link}
                                </a>
                            ))}
                        </div>

                        {/* Right */}
                        <div className="flex items-center gap-2">
                            <button className="hidden sm:flex items-center gap-2 text-white/60 hover:text-white bg-white/[0.06] hover:bg-white/10 border border-white/[0.08] px-4 py-2 rounded-xl text-sm font-medium transition-all">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                                Sign In
                            </button>
                            <button className="relative hidden sm:flex items-center gap-2 text-white text-sm font-bold px-5 py-2 rounded-xl overflow-hidden group">
                                <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600" />
                                <div className="absolute inset-0 bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                                <svg className="relative w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                </svg>
                                <span className="relative">Get App</span>
                            </button>

                            <button className="md:hidden text-white/60 hover:text-white p-2 rounded-xl hover:bg-white/10 transition-all"
                                onClick={() => setMenuOpen(!menuOpen)}>
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    {menuOpen
                                        ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                        : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                    }
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {menuOpen && (
                <div className="md:hidden bg-[#050508]/95 backdrop-blur-2xl border-b border-white/[0.06] px-4 py-4 flex flex-col gap-1">
                    {['Home', 'Trending', 'Collections', 'Explore'].map((link) => (
                        <a key={link} href="/" className="text-white/60 hover:text-white hover:bg-white/10 px-4 py-2.5 rounded-xl text-sm font-medium transition-all">
                            {link}
                        </a>
                    ))}
                    <div className="flex gap-2 mt-3">
                        <button className="flex-1 text-white/60 bg-white/[0.06] border border-white/[0.08] px-4 py-2.5 rounded-xl text-sm font-medium">Sign In</button>
                        <button className="flex-1 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600 text-white px-4 py-2.5 rounded-xl text-sm font-bold">Get App</button>
                    </div>
                </div>
            )}
        </nav>
    );
}
