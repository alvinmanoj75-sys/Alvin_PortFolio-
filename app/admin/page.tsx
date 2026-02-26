'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Lock, Shield, Eye, EyeOff, Terminal } from 'lucide-react'
import CustomCursor from '@/components/CustomCursor'

export default function AdminLoginPage() {
    const router = useRouter()
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [showPass, setShowPass] = useState(false)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        // Simulate a brief loading state for UX
        setTimeout(() => {
            if (username === 'admin' && password === 'admin') {
                localStorage.setItem('admin_logged_in', 'true')
                router.push('/admin/dashboard')
            } else {
                setError('ACCESS_DENIED: Invalid credentials')
                setLoading(false)
            }
        }, 800)
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#050a18] cyber-grid relative overflow-hidden">
            <CustomCursor />

            {/* Background glows */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 pointer-events-none"
                style={{ background: 'radial-gradient(circle, #b400ff, transparent)', filter: 'blur(80px)' }} />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full opacity-10 pointer-events-none"
                style={{ background: 'radial-gradient(circle, #00f0ff, transparent)', filter: 'blur(80px)' }} />

            {/* Corner decorations */}
            {['top-6 left-6 border-t-2 border-l-2', 'top-6 right-6 border-t-2 border-r-2',
                'bottom-6 left-6 border-b-2 border-l-2', 'bottom-6 right-6 border-b-2 border-r-2'
            ].map((cls, i) => (
                <div key={i} className={`absolute w-12 h-12 ${cls}`}
                    style={{ borderColor: 'rgba(0,240,255,0.25)' }} />
            ))}

            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-md mx-4"
            >
                <div className="glass rounded-lg overflow-hidden" style={{ border: '1px solid rgba(0,240,255,0.2)' }}>
                    {/* Header */}
                    <div className="px-8 py-6"
                        style={{ background: 'rgba(0,240,255,0.04)', borderBottom: '1px solid rgba(0,240,255,0.1)' }}>
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 flex items-center justify-center rounded"
                                style={{ background: 'rgba(0,240,255,0.1)', border: '1px solid rgba(0,240,255,0.3)', boxShadow: '0 0 15px rgba(0,240,255,0.2)' }}>
                                <Shield size={18} style={{ color: '#00f0ff' }} />
                            </div>
                            <div>
                                <div className="font-orbitron text-xs font-bold tracking-widest text-white">
                                    ADMIN PORTAL
                                </div>
                                <div className="font-mono text-xs" style={{ color: '#8ba7c7' }}>
                                    Alvin Manoj // Secure Access
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Terminal size={10} style={{ color: '#00f0ff', opacity: 0.6 }} />
                            <span className="font-mono text-xs" style={{ color: '#8ba7c7', opacity: 0.6 }}>
                                AUTHENTICATION_REQUIRED
                            </span>
                        </div>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleLogin} className="px-8 py-8">
                        <div className="mb-5">
                            <label className="font-mono text-xs tracking-widest mb-2 block" style={{ color: '#8ba7c7' }}>
                                USERNAME
                            </label>
                            <input
                                type="text"
                                value={username}
                                onChange={e => setUsername(e.target.value)}
                                required
                                className="cyber-input px-4 py-3 rounded-sm text-sm"
                                placeholder="admin"
                                autoComplete="username"
                            />
                        </div>

                        <div className="mb-7">
                            <label className="font-mono text-xs tracking-widest mb-2 block" style={{ color: '#8ba7c7' }}>
                                PASSWORD
                            </label>
                            <div className="relative">
                                <input
                                    type={showPass ? 'text' : 'password'}
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    required
                                    className="cyber-input px-4 py-3 pr-12 rounded-sm text-sm"
                                    placeholder="••••••••"
                                    autoComplete="current-password"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPass(!showPass)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-none"
                                    style={{ color: '#8ba7c7' }}
                                >
                                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>

                        {error && (
                            <div className="mb-5 flex items-center gap-2 px-4 py-3 rounded-sm font-mono text-xs"
                                style={{ background: 'rgba(255,0,110,0.1)', border: '1px solid rgba(255,0,110,0.3)', color: '#ff006e' }}>
                                <Lock size={12} />
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="glow-btn w-full py-4 text-sm rounded-sm flex items-center justify-center gap-2 disabled:opacity-60"
                        >
                            {loading ? (
                                <span className="font-mono text-xs tracking-widest">AUTHENTICATING...</span>
                            ) : (
                                <>
                                    <Lock size={14} />
                                    <span className="font-orbitron text-xs tracking-widest">ACCESS SYSTEM</span>
                                </>
                            )}
                        </button>

                        <div className="mt-6 text-center">
                            <a href="/" className="font-mono text-xs cursor-none transition-colors"
                                style={{ color: '#8ba7c7' }}
                                onMouseEnter={e => (e.currentTarget.style.color = '#00f0ff')}
                                onMouseLeave={e => (e.currentTarget.style.color = '#8ba7c7')}
                            >
                                ← Return to Portfolio
                            </a>
                        </div>
                    </form>
                </div>
            </motion.div>
        </div>
    )
}
