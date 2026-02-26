'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github, Lock, Network, Bug } from 'lucide-react'

const projects = [
    {
        title: 'NetSentinel IDS',
        category: 'NETWORK SECURITY',
        icon: Network,
        color: '#00f0ff',
        description: 'Built a custom Intrusion Detection System using Python and Scapy that monitors network traffic in real-time, detects anomalies, and alerts on suspicious patterns using ML-based heuristics.',
        tags: ['Python', 'Scapy', 'Machine Learning', 'SIEM'],
        year: '2024',
    },
    {
        title: 'VaultBreaker CTF Suite',
        category: 'PENETRATION TESTING',
        icon: Lock,
        color: '#b400ff',
        description: 'A modular penetration testing framework for CTF competitions, integrating automated exploitation, payload generation, and a custom dashboard for tracking attack chains and discovered vulnerabilities.',
        tags: ['Metasploit', 'Python', 'Bash', 'Burp Suite'],
        year: '2023',
    },
    {
        title: '404 Web Scanner',
        category: 'VULNERABILITY SCANNING',
        icon: Bug,
        color: '#00ff9d',
        description: 'An AI-powered web vulnerability scanner featuring technology fingerprinting, security header analysis, passive reconnaissance, and Ollama-based LLM exploitation analysis with a clean dark-mode UI.',
        tags: ['Python', 'AI/LLM', 'Nmap', 'OWASP'],
        year: '2024',
    },
]

export default function ProjectsSection() {
    return (
        <section id="projects" style={{ padding: '7rem 0', background: '#050a18', position: 'relative' }}>
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.3 }} className="cyber-grid" />

            <div className="section-container" style={{ position: 'relative' }}>
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    style={{ textAlign: 'center', marginBottom: '4rem' }}
                >
                    <span className="font-mono text-xs tracking-widest" style={{ color: '#00f0ff', opacity: 0.7 }}>
            // SECTION_04
                    </span>
                    <h2 className="font-orbitron text-white" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, marginTop: '0.5rem', marginBottom: '1rem' }}>
                        FEATURED <span style={{ color: '#00f0ff' }}>PROJECTS</span>
                    </h2>
                    <div className="section-divider" />
                </motion.div>

                {/* Project cards — guaranteed 3-col grid */}
                <div className="grid-3col">
                    {projects.map((p, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: i * 0.15 }}
                            className="project-card rounded-lg"
                            style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
                        >
                            {/* Top color bar */}
                            <div style={{ height: '4px', background: `linear-gradient(90deg, ${p.color}, transparent)` }} />

                            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                                {/* Header */}
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                    <div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                            <p.icon size={14} style={{ color: p.color }} />
                                            <span className="font-mono" style={{ fontSize: '0.65rem', letterSpacing: '0.15em', color: p.color, opacity: 0.8 }}>{p.category}</span>
                                        </div>
                                        <h3 className="font-orbitron" style={{ fontSize: '1.1rem', fontWeight: 700, color: 'white' }}>{p.title}</h3>
                                    </div>
                                    <span className="font-mono" style={{ fontSize: '0.75rem', color: '#8ba7c7', flexShrink: 0, marginLeft: '0.5rem' }}>{p.year}</span>
                                </div>

                                <p style={{ fontSize: '0.875rem', lineHeight: 1.7, color: '#8ba7c7', flex: 1, marginBottom: '1.25rem' }}>{p.description}</p>

                                {/* Tags */}
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.25rem' }}>
                                    {p.tags.map(tag => (
                                        <span key={tag} className="cyber-badge font-orbitron"
                                            style={{ background: `${p.color}15`, border: `1px solid ${p.color}40`, color: p.color }}>
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Links */}
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <button className="font-mono cursor-none" style={{ fontSize: '0.75rem', color: '#8ba7c7', display: 'flex', alignItems: 'center', gap: '0.375rem', transition: 'color 0.2s' }}
                                        onMouseEnter={e => (e.currentTarget.style.color = p.color)}
                                        onMouseLeave={e => (e.currentTarget.style.color = '#8ba7c7')}>
                                        <Github size={14} /> Source
                                    </button>
                                    <button className="font-mono cursor-none" style={{ fontSize: '0.75rem', color: '#8ba7c7', display: 'flex', alignItems: 'center', gap: '0.375rem', transition: 'color 0.2s' }}
                                        onMouseEnter={e => (e.currentTarget.style.color = p.color)}
                                        onMouseLeave={e => (e.currentTarget.style.color = '#8ba7c7')}>
                                        <ExternalLink size={14} /> Demo
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
