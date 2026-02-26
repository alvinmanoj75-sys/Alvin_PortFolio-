'use client'

import { useEffect, useRef } from 'react'

export default function CustomCursor() {
    const dotRef = useRef<HTMLDivElement>(null)
    const ringRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const dot = dotRef.current
        const ring = ringRef.current
        if (!dot || !ring) return

        let mouseX = 0, mouseY = 0
        let ringX = 0, ringY = 0

        const onMouseMove = (e: MouseEvent) => {
            mouseX = e.clientX
            mouseY = e.clientY
            dot.style.left = `${mouseX}px`
            dot.style.top = `${mouseY}px`
        }

        const animate = () => {
            ringX += (mouseX - ringX) * 0.12
            ringY += (mouseY - ringY) * 0.12
            ring.style.left = `${ringX}px`
            ring.style.top = `${ringY}px`
            requestAnimationFrame(animate)
        }

        const onMouseEnterLink = () => ring.classList.add('hovering')
        const onMouseLeaveLink = () => ring.classList.remove('hovering')

        document.addEventListener('mousemove', onMouseMove)
        animate()

        const addListeners = () => {
            const links = document.querySelectorAll('a, button, [role="button"], input, textarea, select, .skill-card, .project-card')
            links.forEach(el => {
                el.addEventListener('mouseenter', onMouseEnterLink)
                el.addEventListener('mouseleave', onMouseLeaveLink)
            })
        }

        addListeners()
        const observer = new MutationObserver(addListeners)
        observer.observe(document.body, { childList: true, subtree: true })

        return () => {
            document.removeEventListener('mousemove', onMouseMove)
            observer.disconnect()
        }
    }, [])

    return (
        <>
            <div ref={dotRef} className="cursor-dot" />
            <div ref={ringRef} className="cursor-ring" />
        </>
    )
}
