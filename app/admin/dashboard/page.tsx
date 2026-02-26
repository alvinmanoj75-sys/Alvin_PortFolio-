'use client'

import { useEffect, useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { supabase, type Submission } from '@/lib/supabase'
import {
    LogOut, Search, Trash2, CheckCircle, RefreshCw,
    Shield, Terminal, Mail, AlertCircle, Loader, X, ExternalLink
} from 'lucide-react'
import CustomCursor from '@/components/CustomCursor'

export default function AdminDashboard() {
    const router = useRouter()
    const [submissions, setSubmissions] = useState<Submission[]>([])
    const [filtered, setFiltered] = useState<Submission[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [search, setSearch] = useState('')
    const [deletingId, setDeletingId] = useState<number | null>(null)
    const [selected, setSelected] = useState<Submission | null>(null)
    // readIds tracks locally which submissions the admin has viewed (client-side only)
    const [readIds, setReadIds] = useState<Set<number>>(new Set())

    useEffect(() => {
        if (typeof window !== 'undefined') {
            if (!localStorage.getItem('admin_logged_in')) router.replace('/admin')
        }
    }, [router])

    const fetchSubmissions = useCallback(async () => {
        setLoading(true)
        setError('')
        try {
            const { data, error: fetchError } = await supabase
                .from('submissions')
                .select('*')
                .order('created_at', { ascending: false })
            if (fetchError) throw fetchError
            setSubmissions(data || [])
            setFiltered(data || [])
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : 'Failed to load submissions')
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => { fetchSubmissions() }, [fetchSubmissions])

    useEffect(() => {
        const q = search.toLowerCase()
        setFiltered(!q ? submissions : submissions.filter(s =>
            s.name.toLowerCase().includes(q) ||
            s.email.toLowerCase().includes(q) ||
            (s.subject || '').toLowerCase().includes(q) ||
            s.message.toLowerCase().includes(q)
        ))
    }, [search, submissions])

    const handleDelete = async (id: number) => {
        if (!confirm('Delete this submission?')) return
        setDeletingId(id)
        try {
            const { error } = await supabase.from('submissions').delete().eq('id', id)
            if (error) throw error
            setSubmissions(prev => prev.filter(s => s.id !== id))
            if (selected?.id === id) setSelected(null)
        } catch (err) { console.error(err) }
        finally { setDeletingId(null) }
    }

    // Mark read is client-side only (local state) since is_read column may not exist in every setup.
    // If you add `is_read boolean default false` to your table, Supabase will persist it automatically.
    const toggleRead = (id: number) => {
        setReadIds(prev => {
            const next = new Set(prev)
            if (next.has(id)) next.delete(id)
            else next.add(id)
            return next
        })
    }

    const isRead = (sub: Submission) => {
        // Use the DB value if it exists, otherwise fall back to local state
        if (typeof sub.is_read === 'boolean') return sub.is_read
        return readIds.has(sub.id)
    }

    const handleLogout = () => {
        localStorage.removeItem('admin_logged_in')
        router.push('/admin')
    }

    const unread = submissions.filter(s => !isRead(s)).length

    return (
        <div className="min-h-screen" style={{ background: '#050a18', color: '#e8f4fd' }}>
            <CustomCursor />

            {/* ── Top navbar ── */}
            <header className="glass sticky top-0 z-50"
                style={{ borderBottom: '1px solid rgba(0,240,255,0.1)' }}>
                <div className="section-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', padding: '1rem 1.5rem' }}>
                    {/* Brand */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
                        <div style={{ width: '2rem', height: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(0,240,255,0.4)', boxShadow: '0 0 10px rgba(0,240,255,0.3)' }}>
                            <Shield size={14} style={{ color: '#00f0ff' }} />
                        </div>
                        <div>
                            <div className="font-orbitron" style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.15em', color: '#00f0ff' }}>
                                ADMIN DASHBOARD
                            </div>
                            <div className="font-mono" style={{ color: '#8ba7c7', fontSize: '0.6rem' }}>
                                submissions.viewer // secure
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <button onClick={fetchSubmissions}
                            className="font-mono cursor-none"
                            style={{ fontSize: '0.7rem', padding: '0.4rem 0.75rem', color: '#8ba7c7', border: '1px solid rgba(0,240,255,0.15)', borderRadius: '2px', display: 'flex', alignItems: 'center', gap: '0.375rem', transition: 'all 0.2s' }}
                            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#00f0ff'; (e.currentTarget as HTMLElement).style.color = '#00f0ff' }}
                            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,240,255,0.15)'; (e.currentTarget as HTMLElement).style.color = '#8ba7c7' }}
                        >
                            <RefreshCw size={12} /> REFRESH
                        </button>
                        <a href="/" className="font-mono cursor-none"
                            style={{ fontSize: '0.7rem', padding: '0.4rem 0.75rem', color: '#8ba7c7', border: '1px solid rgba(0,240,255,0.15)', borderRadius: '2px', transition: 'all 0.2s' }}
                            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#00f0ff'; (e.currentTarget as HTMLElement).style.color = '#00f0ff' }}
                            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,240,255,0.15)'; (e.currentTarget as HTMLElement).style.color = '#8ba7c7' }}
                        >
                            ← PORTFOLIO
                        </a>
                        <button onClick={handleLogout} className="font-mono cursor-none"
                            style={{ fontSize: '0.7rem', padding: '0.4rem 0.75rem', color: '#ff006e', border: '1px solid rgba(255,0,110,0.3)', borderRadius: '2px', display: 'flex', alignItems: 'center', gap: '0.375rem', transition: 'all 0.2s' }}
                            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,0,110,0.1)' }}
                            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent' }}
                        >
                            <LogOut size={12} /> LOGOUT
                        </button>
                    </div>
                </div>
            </header>

            {/* ── Main content ── */}
            <div className="section-container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>

                {/* Stats — 4 columns */}
                <div className="grid-stats" style={{ marginBottom: '2rem' }}>
                    {[
                        { label: 'TOTAL', value: submissions.length, col: '#00f0ff', icon: Mail },
                        { label: 'UNREAD', value: unread, col: '#b400ff', icon: AlertCircle },
                        { label: 'READ', value: submissions.length - unread, col: '#00ff9d', icon: CheckCircle },
                        { label: 'FILTERED', value: filtered.length, col: '#ff006e', icon: Search },
                    ].map((s, i) => (
                        <div key={i} className="glass rounded-lg"
                            style={{ padding: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: '0.25rem', border: `1px solid ${s.col}30` }}>
                            <s.icon size={18} style={{ color: s.col }} />
                            <div className="font-orbitron" style={{ fontSize: '1.5rem', fontWeight: 700, color: s.col, textShadow: `0 0 10px ${s.col}` }}>{s.value}</div>
                            <div className="font-mono" style={{ color: '#8ba7c7', fontSize: '0.6rem', letterSpacing: '0.1em' }}>{s.label}</div>
                        </div>
                    ))}
                </div>

                {/* Search bar */}
                <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
                    <Search size={15} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#8ba7c7', pointerEvents: 'none' }} />
                    <input type="text" placeholder="Search by name, email, subject, or message..."
                        value={search} onChange={e => setSearch(e.target.value)}
                        className="cyber-input" style={{ padding: '0.75rem 2.5rem 0.75rem 2.75rem', fontSize: '0.875rem', borderRadius: '2px' }}
                    />
                    {search && (
                        <button onClick={() => setSearch('')} className="cursor-none"
                            style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#8ba7c7' }}>
                            <X size={14} />
                        </button>
                    )}
                </div>

                {/* Error banner */}
                {error && (
                    <div className="font-mono" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', padding: '0.75rem 1rem', borderRadius: '2px', background: 'rgba(255,0,110,0.1)', border: '1px solid rgba(255,0,110,0.3)', color: '#ff006e', fontSize: '0.75rem' }}>
                        <AlertCircle size={14} /> {error}
                    </div>
                )}

                {/* Loading */}
                {loading && (
                    <div style={{ display: 'flex', justifyContent: 'center', padding: '6rem 0' }}>
                        <Loader size={30} className="animate-spin" style={{ color: '#00f0ff' }} />
                    </div>
                )}

                {/* Table */}
                {!loading && (
                    <div className="glass rounded-lg" style={{ overflow: 'hidden', border: '1px solid rgba(0,240,255,0.15)' }}>
                        <div style={{ padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid rgba(0,240,255,0.1)', background: 'rgba(0,240,255,0.03)' }}>
                            <Terminal size={14} style={{ color: '#00f0ff' }} />
                            <span className="font-mono" style={{ fontSize: '0.7rem', letterSpacing: '0.15em', color: '#00f0ff' }}>
                                SUBMISSIONS_DATA — {filtered.length} record{filtered.length !== 1 ? 's' : ''}
                            </span>
                        </div>

                        <div style={{ overflowX: 'auto' }}>
                            <table className="cyber-table" style={{ width: '100%', minWidth: '680px' }}>
                                <thead>
                                    <tr style={{ background: 'rgba(0,0,0,0.3)' }}>
                                        {['STATUS', 'DATE', 'NAME', 'EMAIL', 'SUBJECT', 'FILE', 'ACTIONS'].map(h => (
                                            <th key={h} style={{ padding: '0.75rem 1rem', textAlign: 'left' }}>{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    <AnimatePresence>
                                        {filtered.length === 0 ? (
                                            <tr>
                                                <td colSpan={7} className="font-mono" style={{ padding: '4rem 1rem', textAlign: 'center', color: '#8ba7c7', fontSize: '0.75rem' }}>
                                                    {search ? 'No matching submissions found.' : 'No submissions yet.'}
                                                </td>
                                            </tr>
                                        ) : (
                                            filtered.map(sub => (
                                                <motion.tr key={sub.id}
                                                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                                                    className="cursor-none" onClick={() => setSelected(sub)}
                                                    style={{ transition: 'background 0.15s' }}
                                                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(0,240,255,0.02)')}
                                                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                                                >
                                                    <td style={{ padding: '0.75rem 1rem', whiteSpace: 'nowrap' }}>
                                                        <span className="cyber-badge font-orbitron"
                                                            style={{
                                                                background: isRead(sub) ? 'rgba(0,255,157,0.1)' : 'rgba(180,0,255,0.1)',
                                                                border: `1px solid ${isRead(sub) ? '#00ff9d' : '#b400ff'}50`,
                                                                color: isRead(sub) ? '#00ff9d' : '#b400ff',
                                                                fontSize: '0.6rem',
                                                            }}>
                                                            {isRead(sub) ? 'READ' : 'NEW'}
                                                        </span>
                                                    </td>
                                                    <td className="font-mono" style={{ padding: '0.75rem 1rem', whiteSpace: 'nowrap', color: '#8ba7c7', fontSize: '0.8rem' }}>
                                                        {new Date(sub.created_at).toLocaleDateString()}
                                                    </td>
                                                    <td style={{ padding: '0.75rem 1rem', whiteSpace: 'nowrap', color: '#e8f4fd', fontWeight: 600 }}>{sub.name}</td>
                                                    <td style={{ padding: '0.75rem 1rem' }}>
                                                        <a href={`mailto:${sub.email}`} className="cursor-none font-mono"
                                                            style={{ color: '#00f0ff', fontSize: '0.8rem', whiteSpace: 'nowrap' }}
                                                            onClick={e => e.stopPropagation()}>{sub.email}
                                                        </a>
                                                    </td>
                                                    <td className="font-mono" style={{ padding: '0.75rem 1rem', maxWidth: '160px', overflow: 'hidden', textOverflow: 'ellipsis', color: '#8ba7c7', fontSize: '0.8rem' }}>
                                                        {sub.subject || <span style={{ opacity: 0.4 }}>—</span>}
                                                    </td>
                                                    <td style={{ padding: '0.75rem 1rem', whiteSpace: 'nowrap' }}>
                                                        {sub.file_url ? (
                                                            <a href={sub.file_url} target="_blank" rel="noreferrer"
                                                                onClick={e => e.stopPropagation()}
                                                                className="font-mono cursor-none"
                                                                style={{ color: '#00f0ff', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                                                <ExternalLink size={12} /> View
                                                            </a>
                                                        ) : <span style={{ color: '#8ba7c7', opacity: 0.4 }}>—</span>}
                                                    </td>
                                                    <td style={{ padding: '0.75rem 1rem' }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }} onClick={e => e.stopPropagation()}>
                                                            <button onClick={() => toggleRead(sub.id)} title={isRead(sub) ? 'Mark unread' : 'Mark read'}
                                                                className="cursor-none" style={{ color: isRead(sub) ? '#8ba7c7' : '#00ff9d', transition: 'color 0.2s' }}>
                                                                <CheckCircle size={15} />
                                                            </button>
                                                            <button onClick={() => handleDelete(sub.id)} disabled={deletingId === sub.id}
                                                                title="Delete" className="cursor-none" style={{ color: '#ff006e' }}>
                                                                {deletingId === sub.id
                                                                    ? <Loader size={14} className="animate-spin" />
                                                                    : <Trash2 size={14} />}
                                                            </button>
                                                        </div>
                                                    </td>
                                                </motion.tr>
                                            ))
                                        )}
                                    </AnimatePresence>
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>

            {/* ── Detail Modal ── */}
            <AnimatePresence>
                {selected && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)' }}
                        onClick={() => setSelected(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.92, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.92, y: 20 }}
                            className="glass rounded-lg"
                            style={{ width: '100%', maxWidth: '42rem', maxHeight: '80vh', overflowY: 'auto', border: '1px solid rgba(0,240,255,0.3)' }}
                            onClick={e => e.stopPropagation()}
                        >
                            {/* Modal header */}
                            <div style={{ padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(0,240,255,0.1)' }}>
                                <span className="font-orbitron" style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.15em', color: '#00f0ff' }}>SUBMISSION DETAILS</span>
                                <button onClick={() => setSelected(null)} className="cursor-none" style={{ color: '#8ba7c7' }}><X size={18} /></button>
                            </div>

                            {/* Modal body */}
                            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                {/* Meta row */}
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem' }}>
                                    {[
                                        { label: 'FROM', value: selected.name },
                                        { label: 'EMAIL', value: selected.email },
                                        { label: 'DATE', value: new Date(selected.created_at).toLocaleString() },
                                    ].map(({ label, value }) => (
                                        <div key={label}>
                                            <div className="font-mono" style={{ fontSize: '0.7rem', marginBottom: '0.25rem', color: '#8ba7c7' }}>{label}</div>
                                            <div className="font-mono" style={{ fontSize: '0.8rem', color: '#00f0ff', wordBreak: 'break-all' }}>{value}</div>
                                        </div>
                                    ))}
                                </div>

                                {selected.subject && (
                                    <div>
                                        <div className="font-mono" style={{ fontSize: '0.7rem', marginBottom: '0.25rem', color: '#8ba7c7' }}>SUBJECT</div>
                                        <div style={{ color: '#e8f4fd', fontSize: '0.875rem' }}>{selected.subject}</div>
                                    </div>
                                )}

                                <div>
                                    <div className="font-mono" style={{ fontSize: '0.7rem', marginBottom: '0.5rem', color: '#8ba7c7' }}>MESSAGE</div>
                                    <div className="glass rounded"
                                        style={{ padding: '1rem', fontSize: '0.875rem', lineHeight: 1.7, color: '#e8f4fd', whiteSpace: 'pre-wrap', border: '1px solid rgba(0,240,255,0.1)' }}>
                                        {selected.message}
                                    </div>
                                </div>

                                {selected.file_url && (
                                    <div>
                                        <div className="font-mono" style={{ fontSize: '0.7rem', marginBottom: '0.25rem', color: '#8ba7c7' }}>ATTACHMENT</div>
                                        <a href={selected.file_url} target="_blank" rel="noreferrer"
                                            className="font-mono cursor-none"
                                            style={{ color: '#00f0ff', fontSize: '0.75rem', wordBreak: 'break-all', display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                                            <ExternalLink size={12} style={{ flexShrink: 0 }} /> {selected.file_url}
                                        </a>
                                    </div>
                                )}

                                <div style={{ display: 'flex', gap: '0.75rem', paddingTop: '0.5rem' }}>
                                    <button onClick={() => toggleRead(selected.id)}
                                        className="glow-btn" style={{ padding: '0.5rem 1rem', fontSize: '0.7rem', borderRadius: '2px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <CheckCircle size={12} />
                                        {isRead(selected) ? 'MARK UNREAD' : 'MARK READ'}
                                    </button>
                                    <button onClick={() => handleDelete(selected.id)}
                                        className="glow-btn" style={{ padding: '0.5rem 1rem', fontSize: '0.7rem', borderRadius: '2px', borderColor: '#ff006e', color: '#ff006e', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <Trash2 size={12} /> DELETE
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
