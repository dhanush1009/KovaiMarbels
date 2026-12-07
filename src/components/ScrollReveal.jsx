import React, { useEffect, useRef, useState } from 'react'

export function useInView(options = { threshold: 0.01, rootMargin: '60px 0px' }) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Immediately show if already within or above the viewport
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight + 60) {
      setIsVisible(true)
      return
    }

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
        setIsVisible(true)
        observer.unobserve(el)
      }
    }, options)

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, isVisible]
}

export function ScrollReveal({
  children,
  className = '',
  variant = 'up',
  delay = 0,
}) {
  const [ref, isVisible] = useInView()

  const variantClass = {
    up: 'reveal-item',
    left: 'reveal-left',
    right: 'reveal-right',
    image: 'image-anime image-anime-reveal',
  }[variant] || 'reveal-item'

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`${variantClass} ${isVisible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  )
}

export function TextAnime({ text, className = '', as: Tag = 'h2', highlightWord = '' }) {
  const [ref, isVisible] = useInView()
  const words = text.split(' ')

  return (
    <Tag
      ref={ref}
      className={`${isVisible ? 'is-visible' : ''} ${className}`}
    >
      {words.map((word, idx) => {
        const isHighlighted = highlightWord && word.toLowerCase().includes(highlightWord.toLowerCase())
        return (
          <React.Fragment key={idx}>
            <span
              style={{ transitionDelay: `${idx * 45}ms` }}
              className={`text-anime-word ${isHighlighted ? 'text-amber-700' : ''}`}
            >
              {word}
            </span>
            {idx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        )
      })}
    </Tag>
  )
}

export function CountUp({ end, suffix = '', duration = 1400 }) {
  const [ref, isVisible] = useInView()
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isVisible) return

    let start = 0
    const startTime = performance.now()

    const step = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = Math.round(eased * end)

      if (current !== start) {
        start = current
        setCount(current)
      }

      if (progress < 1) {
        requestAnimationFrame(step)
      } else {
        setCount(end)
      }
    }

    const frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [isVisible, end, duration])

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  )
}
