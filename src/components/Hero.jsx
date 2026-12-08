import React from 'react'
import { Link } from 'react-router-dom'
import { Phone, ArrowRight, ShieldCheck, Award, Layers } from 'lucide-react'
import { useInquiry } from '../context/InquiryContext'

const titleLine1 = 'Premium Marble, Granite &'
const titleHighlight = 'Surface Solutions'

export default function Hero() {
  const { openInquiry } = useInquiry()
  const line1Words = titleLine1.split(' ')
  const highlightWords = titleHighlight.split(' ')

  return (
    <section className="relative bg-black text-white min-h-[540px] lg:min-h-[600px] flex items-center overflow-hidden border-b border-stone-800">
      {/* Home Page Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('/images/home-hero-bg.jpg')`
        }}
      />

      {/* Dark black gradient overlay for clean white text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/88 via-black/65 to-black/20" />

      {/* Decorative gold hairline */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-700 via-yellow-600 to-amber-800 z-20" />

      <div className="relative max-w-7xl mx-auto px-4 py-16 lg:py-24 w-full">
        <div className="max-w-2xl space-y-6">
          <div className="hero-badge-anim inline-flex items-center gap-2 bg-amber-950/70 backdrop-blur-xs border border-amber-500/40 px-3.5 py-1 text-amber-300 text-xs font-semibold tracking-wider uppercase rounded-full">
            <Award size={14} /> Established in 1999 · Coimbatore, Tamil Nadu
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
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
                  className="hero-word-anim text-amber-400"
                  style={{ animationDelay: `${0.08 + (line1Words.length + i) * 0.05}s` }}
                >
                  {word}
                </span>
              </span>
            ))}
          </h1>

          <p className="hero-desc-anim text-stone-200 text-base sm:text-lg max-w-2xl leading-relaxed font-medium">
            Kovai Marbles &amp; Granites is an established trader, wholesaler, retailer and supplier providing exquisite natural stone slabs, high-grade granite, and durable full-body tiles for residential and commercial spaces.
          </p>

          {/* CTAs */}
          <div className="hero-cta-anim flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => openInquiry('General Marble & Granite Inquiry')}
              className="btn-modern btn-modern-primary font-semibold px-7 py-3.5 text-sm uppercase tracking-wider flex items-center gap-2"
            >
              Send Inquiry <ArrowRight size={16} />
            </button>

            <Link
              to="/products"
              className="btn-modern border-2 border-white/80 hover:border-amber-400 bg-black/40 hover:bg-white text-white hover:text-stone-900 backdrop-blur-xs font-semibold px-7 py-3 text-sm uppercase tracking-wider"
            >
              Explore Products
            </Link>

            <a
              href="tel:+919344233925"
              className="btn-modern inline-flex items-center gap-2 bg-stone-900/90 hover:bg-stone-800 text-white border border-stone-600 px-6 py-3 text-sm font-semibold shadow-sm"
            >
              <Phone size={16} className="text-amber-400" /> +91 93442 33925
            </a>
          </div>

          {/* Trust highlights */}
          <div className="hero-trust-anim pt-6 border-t border-white/20 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-stone-200 font-semibold">
            <div className="flex items-center gap-2">
              <ShieldCheck size={18} className="text-amber-400 shrink-0" />
              <span>Premium Quality Stone</span>
            </div>
            <div className="flex items-center gap-2">
              <Layers size={18} className="text-amber-400 shrink-0" />
              <span>Wholesale &amp; Retail</span>
            </div>
            <div className="flex items-center gap-2">
              <Award size={18} className="text-amber-400 shrink-0" />
              <span>25+ Years of Trust</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
