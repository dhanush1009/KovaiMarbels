import React from 'react'
import { Link } from 'react-router-dom'
import { Phone, ArrowRight, ShieldCheck, Award, Layers } from 'lucide-react'
import { useInquiry } from '../context/InquiryContext'

export default function Hero() {
  const { openInquiry } = useInquiry()

  return (
    <section className="relative bg-stone-950 text-white min-h-[580px] lg:min-h-[640px] flex items-center overflow-hidden">
      {/* Background with luxury stone texture overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-luminosity scale-105 transition-transform duration-10000"
        style={{
          backgroundImage: `url('https://cpimg.tistatic.com/10662594/b/4/Black-Galaxy-Granite-Slab..jpg')`
        }}
      />
      
      {/* Elegant dark gradient vignettes */}
      <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/85 to-stone-900/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-80" />

      {/* Decorative gold hairline */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-700 via-yellow-600 to-amber-800" />

      <div className="relative max-w-7xl mx-auto px-4 py-20 lg:py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Headline & CTA */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-amber-900/40 border border-amber-500/40 px-3.5 py-1 text-amber-300 text-xs font-semibold tracking-wider uppercase rounded-full">
              <Award size={14} /> Established in 1999 · Coimbatore, Tamil Nadu
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
              Premium Marble, Granite & <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500">Surface Solutions</span>
            </h1>

            <p className="text-stone-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              Kovai Marbles & Granites is an established trader, wholesaler, retailer and supplier providing exquisite natural stone slabs, high-grade granite, and durable full-body tiles for residential and commercial spaces.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => openInquiry('General Marble & Granite Inquiry')}
                className="bg-amber-700 hover:bg-amber-800 text-white font-semibold px-7 py-3.5 text-sm uppercase tracking-wider transition-all duration-200 shadow-lg hover:shadow-amber-900/50 flex items-center gap-2"
              >
                Send Inquiry <ArrowRight size={16} />
              </button>

              <Link
                to="/products"
                className="border-2 border-stone-400/80 hover:border-amber-400 text-white hover:text-amber-300 font-semibold px-7 py-3 text-sm uppercase tracking-wider transition-all duration-200 bg-stone-900/40 backdrop-blur-sm"
              >
                Explore Products
              </Link>

              <a
                href="tel:+917313726756"
                className="inline-flex items-center gap-2 bg-stone-800 hover:bg-stone-700 text-stone-200 px-5 py-3 text-sm font-medium transition"
              >
                <Phone size={16} className="text-amber-400" /> +91 73137 26756
              </a>
            </div>

            {/* Trust highlights */}
            <div className="pt-6 border-t border-stone-800/80 grid grid-cols-3 gap-4 text-xs text-stone-400">
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-amber-400 shrink-0" />
                <span>Premium Quality Stone</span>
              </div>
              <div className="flex items-center gap-2">
                <Layers size={18} className="text-amber-400 shrink-0" />
                <span>Wholesale & Retail</span>
              </div>
              <div className="flex items-center gap-2">
                <Award size={18} className="text-amber-400 shrink-0" />
                <span>25+ Years of Trust</span>
              </div>
            </div>
          </div>

          {/* Showroom / Featured Slab showcase card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md bg-gradient-to-b from-stone-800 to-stone-900 p-2 rounded-lg border border-stone-700/60 shadow-2xl">
              <div className="relative rounded overflow-hidden aspect-[4/3]">
                <img
                  src="https://cpimg.tistatic.com/10662595/b/4/S-White-Polished-Granite-Slab..jpg"
                  alt="S White Polished Granite Slab"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400 bg-black/60 px-2 py-0.5">
                    Featured Collection
                  </span>
                  <h3 className="text-lg font-bold mt-1">S White Polished Granite Slab</h3>
                  <p className="text-xs text-stone-300">Mirror-polished natural white granite for luxurious floors & countertops</p>
                </div>
              </div>

              {/* Quick stats ribbon */}
              <div className="p-3 bg-stone-900/90 rounded mt-2 flex justify-between items-center text-xs text-stone-300">
                <div>
                  <span className="text-stone-500 block text-[10px]">Location</span>
                  <span className="font-semibold text-white">Coimbatore, Tamil Nadu</span>
                </div>
                <div className="text-right">
                  <span className="text-stone-500 block text-[10px]">Business Type</span>
                  <span className="font-semibold text-amber-400">Trader & Wholesaler</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
