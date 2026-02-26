'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { ChevronDown, Terminal } from 'lucide-react'
import ParticleBackground from './ParticleBackground'

export default function HeroSection() {
    const [displayTime, setDisplayTime] = useState('')

    useEffect(() => {
        const tick = () => {
            const now = new Date()
            setDisplayTime(now.toLocaleTimeString('en-US', { hour12: false }))
        }
        tick()
        const id = setInterval(tick, 1000)
        return () => clearInterval(id)
    }, [])

    return (
        <section id="home" className="relative min-h-screen flex flex-col items-center justify-center hero-gradient cyber-grid overflow-hidden">
            <ParticleBackground />

            {/* HUD decoration elements */}
            <div className="absolute top-24 left-6 font-mono text-xs opacity-30" style={{ color: '#00f0ff' }}>
                <div>SYS_STATUS: ONLINE</div>
                <div>THREAT_LEVEL: LOW</div>
                <div>CLOCK: {displayTime}</div>
            </div>
            <div className="absolute top-24 right-6 font-mono text-xs opacity-30 text-right" style={{ color: '#00f0ff' }}>
                <div>LOC: GLOBAL</div>
                <div>FIREWALL: ACTIVE</div>
                <div>ENCRYPT: AES-256</div>
            </div>

            {/* Corner brackets */}
            {[
                'top-20 left-4 border-t-2 border-l-2',
                'top-20 right-4 border-t-2 border-r-2',
                'bottom-20 left-4 border-b-2 border-l-2',
                'bottom-20 right-4 border-b-2 border-r-2',
            ].map((cls, i) => (
                <div key={i} className={`absolute w-10 h-10 ${cls}`}
                    style={{ borderColor: 'rgba(0,240,255,0.4)' }} />
            ))}

            <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
                {/* Terminal tag */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="flex items-center justify-center gap-2 mb-6"
                >
                    <Terminal size={14} style={{ color: '#00f0ff' }} />
                    <span className="font-mono text-xs tracking-widest" style={{ color: '#00f0ff', opacity: 0.8 }}>
                        PORTFOLIO_SYSTEM v2.0.26 — AUTHENTICATED
                    </span>
                </motion.div>

                {/* Main heading */}
                <motion.h1
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="font-orbitron font-black leading-tight mb-4"
                    style={{ fontSize: 'clamp(2.5rem, 8vw, 6rem)' }}
                >
                    <span className="block text-white animate-flicker">ALVIN</span>
                    <span className="block glow-text-cyan" style={{ color: '#00f0ff' }}>MANOJ</span>
                </motion.h1>

                {/* Divider line */}
                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="w-48 h-px mx-auto mb-6"
                    style={{ background: 'linear-gradient(90deg, transparent, #00f0ff, #b400ff, transparent)' }}
                />

                {/* Typing animation */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="font-mono text-base md:text-xl mb-10 h-8"
                    style={{ color: '#8ba7c7' }}
                >
                    <TypeAnimation
                        sequence={[
                            'Cybersecurity Analyst', 2000,
                            'Ethical Hacker', 2000,
                            'Digital Forensics Expert', 2000,
                            'Penetration Tester', 2000,
                            'Network Security Specialist', 2000,
                        ]}
                        wrapper="span"
                        speed={50}
                        repeat={Infinity}
                        style={{ color: '#00f0ff', textShadow: '0 0 8px #00f0ff' }}
                    />
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                    <a href="#contact" className="glow-btn px-8 py-4 text-sm rounded-sm inline-block">
                        ▶ SUBMIT A DETAIL
                    </a>
                    <a href="#about" className="glow-btn glow-btn-purple px-8 py-4 text-sm rounded-sm inline-block"
                        style={{ borderColor: '#b400ff', color: '#b400ff' }}>
                        VIEW PROFILE
                    </a>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                style={{ color: 'rgba(0,240,255,0.5)' }}
            >
                <span className="font-mono text-xs tracking-widest">SCROLL</span>
                <ChevronDown size={18} />
            </motion.div>
        </section>
    )
}
