'use client'

import { motion } from 'framer-motion'
import { Shield, Eye, Cpu } from 'lucide-react'

const stats = [
    { label: 'YEARS EXP', value: '5+' },
    { label: 'SYSTEMS SECURED', value: '200+' },
    { label: 'VULNERABILITIES FOUND', value: '1000+' },
    { label: 'CERTIFICATIONS', value: '8' },
]

const highlights = [
    { icon: Shield, title: 'Defense', desc: 'Built robust security architectures, implemented SIEM solutions, and fortified network perimeters.' },
    { icon: Eye, title: 'Reconnaissance', desc: 'Expert in passive and active information gathering, OSINT, and attack surface mapping.' },
    { icon: Cpu, title: 'Forensics', desc: 'Digital forensics and incident response — tracing breaches, recovering data, and building timelines.' },
]

export default function AboutSection() {
    return (
        <section id="about" className="relative py-28" style={{ background: '#050a18', padding: '7rem 0' }}>
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10"
                    style={{ background: 'radial-gradient(circle, #b400ff, transparent)', filter: 'blur(60px)' }} />
                <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-10"
                    style={{ background: 'radial-gradient(circle, #00f0ff, transparent)', filter: 'blur(60px)' }} />
            </div>

            <div className="section-container relative">
                {/* Section heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    style={{ textAlign: 'center', marginBottom: '4rem' }}
                >
                    <span className="font-mono text-xs tracking-widest" style={{ color: '#00f0ff', opacity: 0.7 }}>
            // SECTION_02
                    </span>
                    <h2 className="font-orbitron text-white" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, marginTop: '0.5rem', marginBottom: '1rem' }}>
                        ABOUT <span style={{ color: '#00f0ff' }}>ME</span>
                    </h2>
                    <div className="section-divider" />
                </motion.div>

                <div className="lg-two-col">
                    {/* Left: Text */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="glass rounded-lg glow-border-cyan" style={{ padding: '2rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00f0ff' }} className="animate-pulse" />
                                <span className="font-mono text-xs tracking-widest" style={{ color: '#00f0ff' }}>PROFILE_DATA.json</span>
                            </div>
                            <p style={{ fontSize: '1.1rem', lineHeight: 1.8, marginBottom: '1.5rem', color: '#8ba7c7' }}>
                                I&#39;m <span style={{ color: '#00f0ff', fontWeight: 600 }}>Alvin Manoj</span>, a seasoned cybersecurity analyst
                                specializing in offensive and defensive security operations. With a passion for understanding how systems break,
                                I help organizations build resilient digital environments.
                            </p>
                            <p style={{ lineHeight: 1.8, marginBottom: '2rem', color: '#8ba7c7' }}>
                                My work spans penetration testing, network forensics, threat intelligence, and security engineering.
                                I operate at the intersection of technology and strategy — transforming vulnerabilities into strengths
                                and turning security chaos into clarity. Every system has a story; I find the hidden chapters.
                            </p>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="glow-btn" style={{ padding: '0.5rem 1.25rem', fontSize: '0.75rem', borderRadius: '2px' }}>LINKEDIN</a>
                                <a href="https://github.com" target="_blank" rel="noreferrer" className="glow-btn"
                                    style={{ padding: '0.5rem 1.25rem', fontSize: '0.75rem', borderRadius: '2px', borderColor: '#b400ff', color: '#b400ff' }}>GITHUB</a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: Stats + Highlights */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            className="grid-2col"
                        >
                            {stats.map((s, i) => (
                                <div key={i} className="glass rounded-lg glow-border-cyan" style={{ padding: '1.25rem', textAlign: 'center' }}>
                                    <div className="font-orbitron" style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.25rem', color: '#00f0ff', textShadow: '0 0 15px #00f0ff' }}>{s.value}</div>
                                    <div className="font-mono" style={{ fontSize: '0.65rem', color: '#8ba7c7', letterSpacing: '0.1em' }}>{s.label}</div>
                                </div>
                            ))}
                        </motion.div>

                        {highlights.map((h, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: 40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="glass rounded-lg glow-border-cyan"
                                style={{ padding: '1.25rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}
                            >
                                <div style={{ width: '40px', height: '40px', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '4px', background: 'rgba(0,240,255,0.08)', border: '1px solid rgba(0,240,255,0.3)' }}>
                                    <h.icon size={18} style={{ color: '#00f0ff' }} />
                                </div>
                                <div>
                                    <div className="font-orbitron" style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem', color: 'white' }}>{h.title}</div>
                                    <p style={{ fontSize: '0.875rem', color: '#8ba7c7', lineHeight: 1.7 }}>{h.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
