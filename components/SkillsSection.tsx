'use client'

import { motion } from 'framer-motion'

const skills = [
    { name: 'Python', icon: '🐍', level: 95, color: '#00f0ff' },
    { name: 'Wireshark', icon: '🦈', level: 90, color: '#b400ff' },
    { name: 'Nmap', icon: '🔍', level: 92, color: '#00f0ff' },
    { name: 'Metasploit', icon: '💥', level: 88, color: '#ff006e' },
    { name: 'Burp Suite', icon: '🕷️', level: 91, color: '#b400ff' },
    { name: 'Network Security', icon: '🛡️', level: 93, color: '#00ff9d' },
    { name: 'Penetration Testing', icon: '🎯', level: 94, color: '#00f0ff' },
    { name: 'Ethical Hacking', icon: '💻', level: 96, color: '#b400ff' },
    { name: 'SIEM Tools', icon: '📊', level: 87, color: '#00ff9d' },
    { name: 'Cryptography', icon: '🔐', level: 85, color: '#ff006e' },
    { name: 'Bash Scripting', icon: '⚡', level: 90, color: '#00f0ff' },
    { name: 'Digital Forensics', icon: '🔬', level: 89, color: '#b400ff' },
]

const certs = [
    { name: 'CEH', full: 'Certified Ethical Hacker' },
    { name: 'OSCP', full: 'Offensive Security Certified Professional' },
    { name: 'CompTIA Security+', full: 'CompTIA Security+' },
    { name: 'CISSP', full: 'Certified Information Systems Security Professional' },
]

export default function SkillsSection() {
    return (
        <section id="skills" style={{ padding: '7rem 0', background: 'linear-gradient(180deg, #050a18, #070d1c, #050a18)', position: 'relative' }}>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(0,240,255,0.04), transparent 70%)', filter: 'blur(40px)', position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />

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
            // SECTION_03
                    </span>
                    <h2 className="font-orbitron text-white" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, marginTop: '0.5rem', marginBottom: '1rem' }}>
                        SKILLS & <span style={{ color: '#00f0ff' }}>EXPERTISE</span>
                    </h2>
                    <div className="section-divider" />
                </motion.div>

                {/* Skill cards — guaranteed 4-col grid */}
                <div className="grid-4col" style={{ marginBottom: '4rem' }}>
                    {skills.map((skill, i) => (
                        <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, scale: 0.85 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: i * 0.05 }}
                            className="skill-card rounded-lg"
                            style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}
                        >
                            <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{skill.icon}</div>
                            <div className="font-orbitron" style={{ fontSize: '0.7rem', fontWeight: 600, marginBottom: '0.75rem', color: 'white', lineHeight: 1.3 }}>{skill.name}</div>
                            <div style={{ width: '100%', height: '4px', borderRadius: '2px', background: 'rgba(255,255,255,0.08)' }}>
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${skill.level}%` }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1, delay: i * 0.05 + 0.3 }}
                                    style={{ height: '100%', borderRadius: '2px', background: skill.color, boxShadow: `0 0 8px ${skill.color}` }}
                                />
                            </div>
                            <div className="font-mono" style={{ marginTop: '0.5rem', fontSize: '0.7rem', color: skill.color, opacity: 0.8 }}>{skill.level}%</div>
                        </motion.div>
                    ))}
                </div>

                {/* Certifications — centered flex-wrap row */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    style={{ textAlign: 'center' }}
                >
                    <h3 className="font-orbitron" style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em', marginBottom: '1.5rem', color: '#8ba7c7' }}>
                        CERTIFICATIONS
                    </h3>
                    <div className="flex-center-row" style={{ maxWidth: '560px', margin: '0 auto' }}>
                        {certs.map((c, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="glass rounded-sm"
                                style={{ padding: '0.75rem 1.5rem', border: '1px solid rgba(0,240,255,0.25)', flexShrink: 0 }}
                                title={c.full}
                            >
                                <span className="font-orbitron" style={{ fontSize: '0.75rem', fontWeight: 700, color: '#00f0ff', textShadow: '0 0 8px #00f0ff', whiteSpace: 'nowrap' }}>
                                    {c.name}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
