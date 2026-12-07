import React from 'react'
import { Link } from 'react-router-dom'
import { Phone, ArrowRight, ShieldCheck, Award, Layers } from 'lucide-react'
import { useInquiry } from '../context/InquiryContext'

export default function Hero() {
  const { openInquiry } = useInquiry()

  return (
    <section className="relative bg-gradient-to-br from-stone-100 via-white to-amber-50/50 text-stone-900 min-h-[520px] lg:min-h-[580px] flex items-center overflow-hidden border-b border-stone-200">
      {/* Decorative gold hairline */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-700 via-yellow-600 to-amber-800" />

      <div className="relative max-w-7xl mx-auto px-4 py-16 lg:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-600/30 px-3.5 py-1 text-amber-800 text-xs font-semibold tracking-wider uppercase rounded-full">
              <Award size={14} /> Established in 1999 · Coimbatore, Tamil Nadu
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-stone-900 leading-[1.15]">
              Premium Marble, Granite & <span className="text-amber-700">Surface Solutions</span>
            </h1>

            <p className="text-stone-600 text-base sm:text-lg max-w-2xl leading-relaxed">
              Kovai Marbles & Granites is an established trader, wholesaler, retailer and supplier providing exquisite natural stone slabs, high-grade granite, and durable full-body tiles for residential and commercial spaces.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => openInquiry('General Marble & Granite Inquiry')}
                className="bg-amber-700 hover:bg-amber-800 text-white font-semibold px-6 py-3 text-sm uppercase tracking-wider transition-all duration-200 shadow-md flex items-center gap-2"
              >
                Send Inquiry <ArrowRight size={16} />
              </button>

              <Link
                to="/products"
                className="border-2 border-stone-800 hover:bg-stone-800 text-stone-900 hover:text-white font-semibold px-6 py-2.5 text-sm uppercase tracking-wider transition-all duration-200 bg-white"
              >
                Explore Products
              </Link>

              <a
                href="tel:+919344233925"
                className="inline-flex items-center gap-2 bg-white hover:bg-stone-100 text-stone-900 border border-stone-300 px-5 py-3 text-sm font-medium transition"
              >
                <Phone size={16} className="text-amber-700" /> +91 93442 33925
              </a>
            </div>

            {/* Trust highlights */}
            <div className="pt-6 border-t border-stone-200 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-stone-700 font-medium">
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-amber-700 shrink-0" />
                <span>Premium Quality Stone</span>
              </div>
              <div className="flex items-center gap-2">
                <Layers size={18} className="text-amber-700 shrink-0" />
                <span>Wholesale & Retail</span>
              </div>
              <div className="flex items-center gap-2">
                <Award size={18} className="text-amber-700 shrink-0" />
                <span>25+ Years of Trust</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-lg overflow-hidden shadow-xl border border-stone-200 bg-white">
              <img
                src="/images/hero-showroom.jpg"
                alt="Kovai Marbles & Granites Showroom Collection"
                className="w-full h-full object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
