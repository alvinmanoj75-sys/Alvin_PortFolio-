'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { supabase } from '@/lib/supabase'
import { Send, Paperclip, CheckCircle, XCircle, Loader } from 'lucide-react'

type Status = 'idle' | 'loading' | 'success' | 'error'

export default function ContactSection() {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
    const [file, setFile] = useState<File | null>(null)
    const [status, setStatus] = useState<Status>('idle')
    const [errorMsg, setErrorMsg] = useState('')
    const fileRef = useRef<HTMLInputElement>(null)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFile(e.target.files?.[0] || null)
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setStatus('loading')
        setErrorMsg('')
        try {
            let file_url: string | null = null
            if (file) {
                const ext = file.name.split('.').pop()
                const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
                const { data: uploadData, error: uploadError } = await supabase.storage
                    .from('submission-attachments').upload(filename, file, { upsert: false })
                if (!uploadError && uploadData) {
                    const { data: urlData } = supabase.storage.from('submission-attachments').getPublicUrl(uploadData.path)
                    file_url = urlData.publicUrl
                }
            }
            const { error } = await supabase.from('submissions').insert([{
                name: form.name, email: form.email,
                subject: form.subject || null, message: form.message, file_url,
            }])
            if (error) throw error
            setStatus('success')
            setForm({ name: '', email: '', subject: '', message: '' })
            setFile(null)
        } catch (err: unknown) {
            setStatus('error')
            setErrorMsg(err instanceof Error ? err.message : 'An unexpected error occurred.')
        }
    }

    return (
        <section id="contact" style={{ padding: '7rem 0', position: 'relative', background: 'linear-gradient(180deg, #050a18, #070d1c)' }}>
            <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '24rem', height: '24rem', borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,240,255,0.06), transparent)', filter: 'blur(60px)', pointerEvents: 'none' }} />

            {/* Outer section wrapper — full max-width centered */}
            <div className="section-container" style={{ position: 'relative' }}>
                {/* Section heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    style={{ textAlign: 'center', marginBottom: '3.5rem' }}
                >
                    <span className="font-mono text-xs tracking-widest" style={{ color: '#00f0ff', opacity: 0.7 }}>// SECTION_05</span>
                    <h2 className="font-orbitron text-white" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, marginTop: '0.5rem', marginBottom: '1rem' }}>
                        SUBMIT A <span style={{ color: '#00f0ff' }}>DETAIL</span>
                    </h2>
                    <div className="section-divider" style={{ marginBottom: '1rem' }} />
                    <p className="font-mono" style={{ fontSize: '0.875rem', color: '#8ba7c7', maxWidth: '32rem', margin: '0 auto' }}>
                        Have a security concern, project enquiry, or want to collaborate? Drop your details below.
                    </p>
                </motion.div>

                {/* Form column — narrow and centered */}
                <div className="section-container-sm" style={{ padding: 0 }}>
                    {status === 'success' ? (
                        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                            className="glass rounded-lg glow-border-cyan" style={{ padding: '3rem', textAlign: 'center' }}>
                            <CheckCircle size={48} style={{ color: '#00ff9d', margin: '0 auto 1rem' }} />
                            <h3 className="font-orbitron" style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem', color: 'white' }}>TRANSMISSION RECEIVED</h3>
                            <p style={{ fontSize: '0.875rem', marginBottom: '1.5rem', color: '#8ba7c7' }}>
                                Your message has been securely submitted. Alvin will review and respond shortly.
                            </p>
                            <button onClick={() => setStatus('idle')} className="glow-btn" style={{ padding: '0.75rem 1.5rem', fontSize: '0.75rem', borderRadius: '2px' }}>
                                SUBMIT ANOTHER
                            </button>
                        </motion.div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                        >
                            <form onSubmit={handleSubmit} className="glass rounded-lg glow-border-cyan" style={{ padding: '2rem' }}>
                                {/* Status bar */}
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(0,240,255,0.1)' }}>
                                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00f0ff' }} className="animate-pulse" />
                                    <span className="font-mono" style={{ fontSize: '0.7rem', letterSpacing: '0.15em', color: '#00f0ff' }}>SECURE_TRANSMISSION_PORTAL</span>
                                </div>

                                {/* Name + Email row */}
                                <div className="form-field-row" style={{ marginBottom: '1.25rem' }}>
                                    <div>
                                        <label className="font-mono" style={{ fontSize: '0.7rem', letterSpacing: '0.15em', display: 'block', marginBottom: '0.5rem', color: '#8ba7c7' }}>FULL_NAME *</label>
                                        <input type="text" name="name" value={form.name} onChange={handleChange} required
                                            className="cyber-input" style={{ padding: '0.75rem 1rem', borderRadius: '2px', fontSize: '0.875rem' }} placeholder="John Doe" />
                                    </div>
                                    <div>
                                        <label className="font-mono" style={{ fontSize: '0.7rem', letterSpacing: '0.15em', display: 'block', marginBottom: '0.5rem', color: '#8ba7c7' }}>EMAIL_ADDRESS *</label>
                                        <input type="email" name="email" value={form.email} onChange={handleChange} required
                                            className="cyber-input" style={{ padding: '0.75rem 1rem', borderRadius: '2px', fontSize: '0.875rem' }} placeholder="john@example.com" />
                                    </div>
                                </div>

                                <div style={{ marginBottom: '1.25rem' }}>
                                    <label className="font-mono" style={{ fontSize: '0.7rem', letterSpacing: '0.15em', display: 'block', marginBottom: '0.5rem', color: '#8ba7c7' }}>SUBJECT (optional)</label>
                                    <input type="text" name="subject" value={form.subject} onChange={handleChange}
                                        className="cyber-input" style={{ padding: '0.75rem 1rem', borderRadius: '2px', fontSize: '0.875rem' }} placeholder="Security audit request..." />
                                </div>

                                <div style={{ marginBottom: '1.25rem' }}>
                                    <label className="font-mono" style={{ fontSize: '0.7rem', letterSpacing: '0.15em', display: 'block', marginBottom: '0.5rem', color: '#8ba7c7' }}>MESSAGE *</label>
                                    <textarea name="message" value={form.message} onChange={handleChange} required rows={6}
                                        className="cyber-input" style={{ padding: '0.75rem 1rem', borderRadius: '2px', fontSize: '0.875rem', resize: 'none' }}
                                        placeholder="Describe your security concern or enquiry in detail..." />
                                </div>

                                <div style={{ marginBottom: '2rem' }}>
                                    <label className="font-mono" style={{ fontSize: '0.7rem', letterSpacing: '0.15em', display: 'block', marginBottom: '0.5rem', color: '#8ba7c7' }}>ATTACHMENT (optional)</label>
                                    <div onClick={() => fileRef.current?.click()}
                                        style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', borderRadius: '2px', border: '1px dashed rgba(0,240,255,0.3)', background: 'rgba(0,240,255,0.02)', cursor: 'none', color: file ? '#00f0ff' : '#8ba7c7' }}>
                                        <Paperclip size={14} />
                                        <span className="font-mono" style={{ fontSize: '0.75rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                            {file ? file.name : 'Click to attach file...'}
                                        </span>
                                        {file && (
                                            <button type="button" onClick={e => { e.stopPropagation(); setFile(null) }}
                                                style={{ marginLeft: 'auto', fontSize: '0.75rem', cursor: 'none', color: '#ff006e', flexShrink: 0 }}>✕</button>
                                        )}
                                    </div>
                                    <input ref={fileRef} type="file" style={{ display: 'none' }} onChange={handleFile}
                                        accept=".txt,.log,.pdf,.png,.jpg,.jpeg,.zip" />
                                </div>

                                {status === 'error' && (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', padding: '0.75rem 1rem', borderRadius: '2px', background: 'rgba(255,0,110,0.1)', border: '1px solid rgba(255,0,110,0.3)' }}>
                                        <XCircle size={14} style={{ color: '#ff006e' }} />
                                        <span className="font-mono" style={{ fontSize: '0.75rem', color: '#ff006e' }}>ERROR: {errorMsg || 'Transmission failed.'}</span>
                                    </div>
                                )}

                                <button type="submit" disabled={status === 'loading'} className="glow-btn-solid"
                                    style={{ width: '100%', padding: '1rem', fontSize: '0.875rem', fontWeight: 700, borderRadius: '2px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', opacity: status === 'loading' ? 0.6 : 1 }}>
                                    {status === 'loading' ? <><Loader size={16} className="animate-spin" /> TRANSMITTING...</> : <><Send size={16} /> SEND SECURE MESSAGE</>}
                                </button>
                            </form>
                        </motion.div>
                    )}
                </div>
            </div>
        </section>
    )
}
