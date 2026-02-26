'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Shield } from 'lucide-react'

const navLinks = [
    { label: 'HOME', href: '#home' },
    { label: 'ABOUT', href: '#about' },
    { label: 'SKILLS', href: '#skills' },
    { label: 'PROJECTS', href: '#projects' },
    { label: 'CONTACT', href: '#contact' },
]

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass shadow-lg shadow-cyan-500/10' : 'bg-transparent'
                }`}
        >
            <div className="section-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 1.5rem' }}>
                {/* Logo */}
                <Link href="#home" className="flex items-center gap-2 group cursor-none">
                    <div className="w-8 h-8 border border-cyan-400 flex items-center justify-center"
                        style={{ boxShadow: '0 0 10px rgba(0,240,255,0.5)' }}>
                        <Shield size={16} className="text-cyan-400" />
                    </div>
                    <span className="font-orbitron text-sm font-bold tracking-widest"
                        style={{ color: '#00f0ff', textShadow: '0 0 8px #00f0ff' }}>
                        AM
                    </span>
                </Link>

                {/* Desktop links */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map(link => (
                        <a key={link.label} href={link.href} className="nav-link">
                            {link.label}
                        </a>
                    ))}
                    <Link href="/admin" className="nav-link" style={{ color: '#b400ff' }}>
                        ADMIN
                    </Link>
                </div>

                {/* CTA */}
                <a
                    href="#contact"
                    className="hidden md:block glow-btn px-5 py-2 text-xs rounded-sm"
                >
                    GET IN TOUCH
                </a>

                {/* Mobile hamburger */}
                <button
                    className="md:hidden text-cyan-400 cursor-none"
                    onClick={() => setMobileOpen(!mobileOpen)}
                >
                    {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {/* Mobile menu */}
            {mobileOpen && (
                <div className="md:hidden glass border-t border-cyan-500/20 px-6 py-6 flex flex-col gap-5">
                    {navLinks.map(link => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="nav-link text-sm"
                            onClick={() => setMobileOpen(false)}
                        >
                            {link.label}
                        </a>
                    ))}
                    <Link href="/admin" className="nav-link text-sm" style={{ color: '#b400ff' }}
                        onClick={() => setMobileOpen(false)}>
                        ADMIN
                    </Link>
                    <a href="#contact" className="glow-btn px-5 py-2 text-xs rounded-sm text-center"
                        onClick={() => setMobileOpen(false)}>
                        GET IN TOUCH
                    </a>
                </div>
            )}
        </nav>
    )
}
