'use client'

import { Github, Linkedin, Mail, Shield, Terminal } from 'lucide-react'

export default function Footer() {
    return (
        <footer className="relative py-12 px-6" style={{ background: '#030710', borderTop: '1px solid rgba(0,240,255,0.1)' }}>
            <div className="section-container">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    {/* Brand */}
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 border border-cyan-400 flex items-center justify-center"
                            style={{ boxShadow: '0 0 10px rgba(0,240,255,0.4)' }}>
                            <Shield size={14} style={{ color: '#00f0ff' }} />
                        </div>
                        <div>
                            <div className="font-orbitron text-sm font-bold" style={{ color: '#00f0ff', textShadow: '0 0 8px #00f0ff' }}>
                                ALVIN MANOJ
                            </div>
                            <div className="font-mono text-xs" style={{ color: '#8ba7c7' }}>
                                Cybersecurity Analyst
                            </div>
                        </div>
                    </div>

                    {/* Links */}
                    <nav className="flex items-center gap-6">
                        {[
                            { href: '#home', label: 'HOME' },
                            { href: '#about', label: 'ABOUT' },
                            { href: '#skills', label: 'SKILLS' },
                            { href: '#projects', label: 'PROJECTS' },
                            { href: '#contact', label: 'CONTACT' },
                        ].map(l => (
                            <a key={l.label} href={l.href}
                                className="font-mono text-xs tracking-widest transition-colors"
                                style={{ color: '#8ba7c7' }}
                                onMouseEnter={e => (e.currentTarget.style.color = '#00f0ff')}
                                onMouseLeave={e => (e.currentTarget.style.color = '#8ba7c7')}
                            >
                                {l.label}
                            </a>
                        ))}
                    </nav>

                    {/* Social icons */}
                    <div className="flex items-center gap-4">
                        {[
                            { href: 'https://linkedin.com', Icon: Linkedin, label: 'LinkedIn' },
                            { href: 'https://github.com', Icon: Github, label: 'GitHub' },
                            { href: 'mailto:alvin@example.com', Icon: Mail, label: 'Email' },
                        ].map(({ href, Icon, label }) => (
                            <a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={label}
                                className="w-9 h-9 flex items-center justify-center rounded-sm transition-all cursor-none"
                                style={{ border: '1px solid rgba(0,240,255,0.2)', color: '#8ba7c7' }}
                                onMouseEnter={e => {
                                    (e.currentTarget as HTMLElement).style.borderColor = '#00f0ff'
                                        ; (e.currentTarget as HTMLElement).style.color = '#00f0ff'
                                        ; (e.currentTarget as HTMLElement).style.boxShadow = '0 0 12px rgba(0,240,255,0.4)'
                                }}
                                onMouseLeave={e => {
                                    ; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,240,255,0.2)'
                                        ; (e.currentTarget as HTMLElement).style.color = '#8ba7c7'
                                        ; (e.currentTarget as HTMLElement).style.boxShadow = 'none'
                                }}
                            >
                                <Icon size={16} />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Copyright */}
                <div className="mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-3"
                    style={{ borderTop: '1px solid rgba(0,240,255,0.06)' }}>
                    <div className="flex items-center gap-2 font-mono text-xs" style={{ color: '#8ba7c7', opacity: 0.5 }}>
                        <Terminal size={12} />
                        <span>© {new Date().getFullYear()} Alvin Manoj. All systems secured.</span>
                    </div>
                    <div className="font-mono text-xs" style={{ color: '#8ba7c7', opacity: 0.4 }}>
                        Built with Next.js · Supabase · Framer Motion
                    </div>
                </div>
            </div>
        </footer>
    )
}
