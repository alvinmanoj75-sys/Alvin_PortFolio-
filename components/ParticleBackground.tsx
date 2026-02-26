'use client'

import { useEffect, useRef } from 'react'

interface Particle {
    x: number
    y: number
    vx: number
    vy: number
    size: number
    opacity: number
    color: string
}

export default function ParticleBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        if (!ctx) return

        const resize = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
        }
        resize()
        window.addEventListener('resize', resize)

        const colors = ['#00f0ff', '#b400ff', '#0066ff', '#00ff9d']
        const particles: Particle[] = []
        const count = 120

        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                size: Math.random() * 2 + 0.5,
                opacity: Math.random() * 0.6 + 0.1,
                color: colors[Math.floor(Math.random() * colors.length)],
            })
        }

        let mouseX = -1000, mouseY = -1000
        const onMouseMove = (e: MouseEvent) => {
            mouseX = e.clientX
            mouseY = e.clientY
        }
        window.addEventListener('mousemove', onMouseMove)

        let animId: number
        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)

            // Draw connections
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x
                    const dy = particles[i].y - particles[j].y
                    const dist = Math.sqrt(dx * dx + dy * dy)
                    if (dist < 130) {
                        ctx.beginPath()
                        ctx.strokeStyle = `rgba(0, 240, 255, ${0.12 * (1 - dist / 130)})`
                        ctx.lineWidth = 0.5
                        ctx.moveTo(particles[i].x, particles[i].y)
                        ctx.lineTo(particles[j].x, particles[j].y)
                        ctx.stroke()
                    }
                }
                // Mouse connections
                const mdx = particles[i].x - mouseX
                const mdy = particles[i].y - mouseY
                const mdist = Math.sqrt(mdx * mdx + mdy * mdy)
                if (mdist < 200) {
                    ctx.beginPath()
                    ctx.strokeStyle = `rgba(0, 240, 255, ${0.3 * (1 - mdist / 200)})`
                    ctx.lineWidth = 0.8
                    ctx.moveTo(particles[i].x, particles[i].y)
                    ctx.lineTo(mouseX, mouseY)
                    ctx.stroke()
                }
            }

            // Draw particles
            particles.forEach(p => {
                ctx.beginPath()
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
                ctx.fillStyle = p.color + Math.floor(p.opacity * 255).toString(16).padStart(2, '0')
                ctx.shadowBlur = 8
                ctx.shadowColor = p.color
                ctx.fill()
                ctx.shadowBlur = 0

                p.x += p.vx
                p.y += p.vy
                if (p.x < 0 || p.x > canvas.width) p.vx = -p.vx
                if (p.y < 0 || p.y > canvas.height) p.vy = -p.vy
            })

            animId = requestAnimationFrame(draw)
        }

        draw()

        return () => {
            cancelAnimationFrame(animId)
            window.removeEventListener('resize', resize)
            window.removeEventListener('mousemove', onMouseMove)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none"
            style={{ zIndex: 0 }}
        />
    )
}
