import { useState, useEffect } from 'react';

interface Feature {
    icon: string;
    title: string;
    description: string;
}

const fallbackFeatures: Feature[] = [
    { icon: '⚡', title: 'Lightning Fast', description: 'Built with Vite + React for blazing performance' },
    { icon: '🎨', title: 'Beautiful UI', description: 'Tailwind CSS v4 with premium glassmorphism design' },
    { icon: '🔒', title: 'Secure Backend', description: 'Express + Node.js with robust API architecture' },
    { icon: '🚀', title: 'Production Ready', description: 'TypeScript end-to-end with modern tooling' },
];

const techStack = [
    { name: 'React', color: 'from-cyan-400 to-blue-500' },
    { name: 'Tailwind', color: 'from-teal-400 to-cyan-500' },
    { name: 'Express', color: 'from-green-400 to-emerald-500' },
    { name: 'Node.js', color: 'from-lime-400 to-green-500' },
    { name: 'TypeScript', color: 'from-blue-400 to-indigo-500' },
    { name: 'Vite', color: 'from-purple-400 to-violet-500' },
];

export default function Welcome() {
    const [features, setFeatures] = useState<Feature[]>(fallbackFeatures);
    const [apiStatus, setApiStatus] = useState<'loading' | 'connected' | 'offline'>('loading');
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        // Fetch data from Express API
        fetch('/api/welcome')
            .then(res => res.json())
            .then(data => {
                setFeatures(data.features);
                setApiStatus('connected');
            })
            .catch(() => {
                setApiStatus('offline');
            });
    }, []);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div className="relative min-h-screen bg-surface-950 text-white overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden">
                {/* Primary gradient orb */}
                <div
                    className="absolute w-[600px] h-[600px] rounded-full animate-pulse-glow"
                    style={{
                        background: 'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)',
                        left: `calc(30% + ${mousePosition.x * 0.02}px)`,
                        top: `calc(20% + ${mousePosition.y * 0.02}px)`,
                        transition: 'left 0.3s ease-out, top 0.3s ease-out',
                    }}
                />
                {/* Accent gradient orb */}
                <div
                    className="absolute w-[500px] h-[500px] rounded-full animate-pulse-glow"
                    style={{
                        background: 'radial-gradient(circle, rgba(56, 189, 248, 0.1) 0%, transparent 70%)',
                        right: `calc(20% + ${mousePosition.x * -0.015}px)`,
                        bottom: `calc(10% + ${mousePosition.y * -0.015}px)`,
                        transition: 'right 0.3s ease-out, bottom 0.3s ease-out',
                        animationDelay: '1.5s',
                    }}
                />
                {/* Grid pattern */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
                        backgroundSize: '60px 60px',
                    }}
                />
                {/* Floating particles */}
                {[...Array(6)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 rounded-full bg-primary-400/30 animate-float"
                        style={{
                            left: `${15 + i * 15}%`,
                            top: `${20 + (i % 3) * 25}%`,
                            animationDelay: `${i * 0.8}s`,
                            animationDuration: `${4 + i * 0.5}s`,
                        }}
                    />
                ))}
            </div>

            {/* Navigation Bar */}
            <nav className="relative z-10 flex items-center justify-between px-8 py-5">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/25">
                        <span className="text-lg font-bold">A</span>
                    </div>
                    <span className="text-xl font-bold tracking-tight">AI001</span>
                </div>
                <div className="flex items-center gap-3">
                    {/* API Status Indicator */}
                    <div className="glass-button rounded-full px-4 py-2 flex items-center gap-2 text-sm">
                        <div className={`w-2 h-2 rounded-full ${apiStatus === 'connected' ? 'bg-emerald-400 shadow-lg shadow-emerald-400/50' :
                                apiStatus === 'loading' ? 'bg-amber-400 animate-pulse' :
                                    'bg-red-400'
                            }`} />
                        <span className="text-white/60">
                            {apiStatus === 'connected' ? 'API Connected' :
                                apiStatus === 'loading' ? 'Connecting...' : 'API Offline'}
                        </span>
                    </div>
                    <button className="glass-button rounded-xl px-5 py-2.5 text-sm font-medium text-white/80 hover:text-white hover:bg-white/12 transition-all duration-300 cursor-pointer">
                        Sign In
                    </button>
                    <button className="rounded-xl px-5 py-2.5 text-sm font-medium bg-gradient-to-r from-primary-500 to-accent-500 hover:from-primary-600 hover:to-accent-600 shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 transition-all duration-300 cursor-pointer">
                        Get Started
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="relative z-10 flex flex-col items-center justify-center px-8 pt-16 pb-8">
                {/* Badge */}
                <div className="animate-fade-in-up opacity-0 mb-8">
                    <div className="glass-button rounded-full px-5 py-2 flex items-center gap-2 text-sm">
                        <span className="w-2 h-2 rounded-full bg-primary-400 animate-pulse" />
                        <span className="text-white/60">Full-Stack TypeScript Project</span>
                    </div>
                </div>

                {/* Title */}
                <h1 className="animate-fade-in-up opacity-0 delay-200 text-center max-w-4xl mb-6">
                    <span className="block text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight">
                        Build Something
                    </span>
                    <span className="block text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight text-gradient">
                        Extraordinary
                    </span>
                </h1>

                {/* Subtitle */}
                <p className="animate-fade-in-up opacity-0 delay-400 text-lg sm:text-xl text-white/50 text-center max-w-2xl mb-12 leading-relaxed">
                    A modern full-stack starter powered by React, Tailwind CSS v4, Express, and Node.js —
                    engineered for speed, elegance, and developer happiness.
                </p>

                {/* CTA Buttons */}
                <div className="animate-fade-in-up opacity-0 delay-500 flex flex-wrap items-center gap-4 mb-20">
                    <button className="group relative rounded-2xl px-8 py-4 text-base font-semibold bg-gradient-to-r from-primary-500 to-accent-500 hover:from-primary-600 hover:to-accent-600 shadow-xl shadow-primary-500/25 hover:shadow-primary-500/40 transition-all duration-300 hover:scale-[1.02] cursor-pointer">
                        <span className="flex items-center gap-2">
                            Explore Dashboard
                            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </span>
                    </button>
                    <button className="glass-button rounded-2xl px-8 py-4 text-base font-semibold text-white/80 hover:text-white hover:bg-white/12 transition-all duration-300 hover:scale-[1.02] cursor-pointer">
                        View Documentation
                    </button>
                </div>

                {/* Tech Stack Pills */}
                <div className="animate-fade-in-up opacity-0 delay-600 flex flex-wrap items-center justify-center gap-3 mb-20">
                    {techStack.map((tech, i) => (
                        <div
                            key={tech.name}
                            className="group glass-button rounded-full px-4 py-2 flex items-center gap-2 hover:bg-white/10 transition-all duration-300 hover:scale-105 cursor-default"
                            style={{ animationDelay: `${600 + i * 80}ms` }}
                        >
                            <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${tech.color} group-hover:scale-150 transition-transform`} />
                            <span className="text-sm text-white/60 group-hover:text-white/90 transition-colors">{tech.name}</span>
                        </div>
                    ))}
                </div>

                {/* Feature Cards */}
                <div className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
                    {features.map((feature, i) => (
                        <div
                            key={feature.title}
                            className="group glass-card p-6 hover:bg-white/8 transition-all duration-500 hover:scale-[1.03] hover:shadow-xl hover:shadow-primary-500/5 animate-fade-in-up opacity-0 cursor-default"
                            style={{ animationDelay: `${700 + i * 120}ms` }}
                        >
                            {/* Icon */}
                            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                                {feature.icon}
                            </div>
                            {/* Title */}
                            <h3 className="text-base font-semibold text-white/90 mb-2 group-hover:text-white transition-colors">
                                {feature.title}
                            </h3>
                            {/* Description */}
                            <p className="text-sm text-white/40 leading-relaxed group-hover:text-white/60 transition-colors">
                                {feature.description}
                            </p>
                            {/* Bottom accent line */}
                            <div className="mt-5 h-px w-0 bg-gradient-to-r from-primary-400 to-accent-400 group-hover:w-full transition-all duration-500" />
                        </div>
                    ))}
                </div>

                {/* Terminal-style Server Info */}
                <div className="animate-fade-in-up opacity-0 delay-800 w-full max-w-2xl glass-card p-6 mb-12">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-3 h-3 rounded-full bg-red-400/80" />
                        <div className="w-3 h-3 rounded-full bg-amber-400/80" />
                        <div className="w-3 h-3 rounded-full bg-emerald-400/80" />
                        <span className="ml-3 text-xs text-white/30 font-mono">terminal</span>
                    </div>
                    <div className="font-mono text-sm space-y-1.5">
                        <p><span className="text-emerald-400">$</span> <span className="text-white/60">npm run dev</span></p>
                        <p className="text-primary-400">✨ Vite dev server running on http://localhost:5173</p>
                        <p className="text-accent-400">✨ Express API running on http://localhost:3001</p>
                        <p className="text-white/30 mt-2">Ready for development...</p>
                        <p className="text-white/20 animate-pulse">▊</p>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="relative z-10 py-8 text-center">
                <p className="text-sm text-white/20">
                    Built with React • Tailwind • Express • Node.js
                </p>
            </footer>
        </div>
    );
}
