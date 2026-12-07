import React, { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { Phone, ArrowRight, ShieldCheck, Award, Layers, ChevronLeft, ChevronRight } from 'lucide-react'
import { useInquiry } from '../context/InquiryContext'

const slides = [
  {
    id: 1,
    badge: 'Established in 1999 · Coimbatore, Tamil Nadu',
    titleLine1: 'Premium Marble, Granite &',
    titleHighlight: 'Surface Solutions',
    description:
      'Kovai Marbles & Granites is an established trader, wholesaler, retailer and supplier providing exquisite natural stone slabs, high-grade granite, and durable full-body tiles for residential and commercial spaces.',
    image: '/images/hero-showroom.jpg',
    imageAlt: 'Kovai Marbles & Granites Showroom Collection',
    inquiryTopic: 'General Marble & Granite Inquiry',
    primaryLink: '/products',
    primaryLabel: 'Explore Products',
  },
  {
    id: 2,
    badge: 'Direct Quarry Sourcing · Wholesale & Retail',
    titleLine1: 'Natural Polished & Textured',
    titleHighlight: 'Granite Slabs',
    description:
      'Explore S White Polished, Black Galaxy, Sira Grey, Ruby Red, Green Hassan, and Leather-finish granites selected for unmatched durability, mirror-like polish, and architectural strength.',
    image: '/images/granite-category.webp',
    imageAlt: 'Natural Granite Slabs Collection',
    inquiryTopic: 'Granite Slabs Inquiry',
    primaryLink: '/granite',
    primaryLabel: 'View Granites',
  },
  {
    id: 3,
    badge: 'Luxury Interiors · Residential & Commercial',
    titleLine1: 'Indian, Imported Marble &',
    titleHighlight: 'Full Body Tiles',
    description:
      'Elevate living rooms, kitchens, and commercial lobbies with timeless Indian White Marble, Statuario veining, and heavy-duty full body vitrified tiles built for lasting elegance.',
    image: '/images/marble-category.webp',
    imageAlt: 'Indian and Imported Marble Slabs',
    inquiryTopic: 'Marble & Full Body Tiles Inquiry',
    primaryLink: '/marble',
    primaryLabel: 'View Marbles',
  },
]

export default function Hero() {
  const { openInquiry } = useInquiry()
  const [current, setCurrent] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length)
  }, [])

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(nextSlide, 5500)
    return () => clearInterval(timer)
  }, [isPaused, nextSlide])

  const slide = slides[current]
  const line1Words = slide.titleLine1.split(' ')
  const highlightWords = slide.titleHighlight.split(' ')

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative bg-gradient-to-br from-stone-100 via-white to-amber-50/50 text-stone-900 min-h-[540px] lg:min-h-[600px] flex items-center overflow-hidden border-b border-stone-200"
    >
      {/* Decorative gold hairline */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-700 via-yellow-600 to-amber-800 z-20" />

      <div className="relative max-w-7xl mx-auto px-4 py-14 lg:py-20 w-full">
        <div
          key={slide.id}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
        >
          {/* Left Content with staggered Artistic-style animations */}
          <div className="lg:col-span-7 space-y-6">
            <div className="hero-badge-anim inline-flex items-center gap-2 bg-amber-50 border border-amber-600/30 px-3.5 py-1 text-amber-800 text-xs font-semibold tracking-wider uppercase rounded-full">
              <Award size={14} /> {slide.badge}
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-stone-900 leading-[1.15]">
              {line1Words.map((word, i) => (
                <span key={`l1-${i}`} className="hero-word-wrap mr-2.5">
                  <span
                    className="hero-word-anim"
                    style={{ animationDelay: `${0.08 + i * 0.05}s` }}
                  >
                    {word}
                  </span>
                </span>
              ))}
              {highlightWords.map((word, i) => (
                <span key={`hl-${i}`} className="hero-word-wrap mr-2.5">
                  <span
                    className="hero-word-anim text-amber-700"
                    style={{ animationDelay: `${0.08 + (line1Words.length + i) * 0.05}s` }}
                  >
                    {word}
                  </span>
                </span>
              ))}
            </h1>

            <p className="hero-desc-anim text-stone-600 text-base sm:text-lg max-w-2xl leading-relaxed">
              {slide.description}
            </p>

            {/* CTAs */}
            <div className="hero-cta-anim flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => openInquiry(slide.inquiryTopic)}
                className="btn-modern btn-modern-primary font-semibold px-7 py-3.5 text-sm uppercase tracking-wider flex items-center gap-2"
              >
                Send Inquiry <ArrowRight size={16} />
              </button>

              <Link
                to={slide.primaryLink}
                className="btn-modern btn-modern-outline font-semibold px-7 py-3 text-sm uppercase tracking-wider"
              >
                {slide.primaryLabel}
              </Link>

              <a
                href="tel:+919344233925"
                className="btn-modern inline-flex items-center gap-2 bg-white hover:bg-stone-100 text-stone-900 border border-stone-300 px-6 py-3 text-sm font-semibold shadow-sm"
              >
                <Phone size={16} className="text-amber-700" /> +91 93442 33925
              </a>
            </div>

            {/* Trust highlights */}
            <div className="hero-trust-anim pt-6 border-t border-stone-200 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-stone-700 font-medium">
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-amber-700 shrink-0" />
                <span>Premium Quality Stone</span>
              </div>
              <div className="flex items-center gap-2">
                <Layers size={18} className="text-amber-700 shrink-0" />
                <span>Wholesale &amp; Retail</span>
              </div>
              <div className="flex items-center gap-2">
                <Award size={18} className="text-amber-700 shrink-0" />
                <span>25+ Years of Trust</span>
              </div>
            </div>
          </div>

          {/* Right Image with Ken Burns reveal + light-sweep hover */}
          <div className="lg:col-span-5">
            <div className="hero-img-anim image-anime rounded-lg overflow-hidden shadow-xl border border-stone-200 bg-white">
              <img
                src={slide.image}
                alt={slide.imageAlt}
                className="w-full h-full object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>

        {/* Slider Controls: Prev/Next & Progress Dots */}
        <div className="mt-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setCurrent(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className="group py-2 focus:outline-none"
              >
                <span
                  className={`block h-1.5 rounded-full overflow-hidden transition-all duration-300 ${
                    idx === current ? 'w-12 bg-stone-300' : 'w-6 bg-stone-300/70 hover:bg-stone-400'
                  }`}
                >
                  {idx === current && !isPaused && (
                    <span
                      key={`prog-${current}`}
                      className="block h-full bg-amber-700 slide-progress-bar"
                    />
                  )}
                  {idx === current && isPaused && (
                    <span className="block h-full w-full bg-amber-700" />
                  )}
                </span>
              </button>
            ))}
            <span className="ml-2 text-xs font-semibold text-stone-500 tabular-nums">
              0{current + 1} / 0{slides.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={prevSlide}
              aria-label="Previous slide"
              className="w-10 h-10 rounded-full border border-stone-300 bg-white hover:bg-amber-700 hover:border-amber-700 hover:text-white text-stone-800 flex items-center justify-center transition-colors shadow-sm"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next slide"
              className="w-10 h-10 rounded-full border border-stone-300 bg-white hover:bg-amber-700 hover:border-amber-700 hover:text-white text-stone-800 flex items-center justify-center transition-colors shadow-sm"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
