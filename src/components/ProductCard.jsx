import React from 'react'
import { Link } from 'react-router-dom'
import { Eye, Send, ArrowUpRight } from 'lucide-react'
import { useInquiry } from '../context/InquiryContext'

export default function ProductCard({ product }) {
  const { openInquiry } = useInquiry()

  return (
    <div className="anime-card bg-white border border-stone-200/90 rounded-2xl shadow-[0_4px_20px_-6px_rgba(28,25,23,0.08)] flex flex-col h-full group overflow-hidden">
      {/* Image showcase with floating pills & hover reveal */}
      <div className="image-anime relative overflow-hidden aspect-[4/3] bg-stone-100">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          onError={(e) => {
            e.target.onerror = null
            e.target.src = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80'
          }}
        />

        {/* Subtle hover vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-stone-950/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

        {/* Floating frosted badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          {product.category && (
            <span className="bg-white/90 backdrop-blur-md text-stone-900 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
              {product.category}
            </span>
          )}
          {product.isNewArrival && (
            <span className="bg-amber-700 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
              New
            </span>
          )}
        </div>

        {/* Floating quick-view circle */}
        <Link
          to={`/products/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md text-stone-900 hover:bg-amber-700 hover:text-white flex items-center justify-center shadow-md opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 z-10"
        >
          <Eye size={16} />
        </Link>

        {/* Bottom slide-up floating quick action pill */}
        <div className="absolute inset-x-3 bottom-3 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out flex items-center gap-2 z-10">
          <Link
            to={`/products/${product.slug}`}
            className="flex-1 bg-white/95 backdrop-blur-md hover:bg-white text-stone-900 py-2 rounded-full text-[11px] font-bold text-center shadow-lg transition-colors"
          >
            View Specs
          </Link>
          <button
            onClick={() => openInquiry(product.name)}
            className="flex-1 bg-amber-700 hover:bg-amber-600 text-white py-2 rounded-full text-[11px] font-bold flex items-center justify-center gap-1 shadow-lg transition-colors"
          >
            <Send size={11} /> Quick Quote
          </button>
        </div>
      </div>

      {/* Modern editorial content */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <Link to={`/products/${product.slug}`} className="flex-1 min-w-0">
            <h3 className="font-bold text-stone-900 text-base leading-snug group-hover:text-amber-700 transition-colors duration-300 line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <Link
            to={`/products/${product.slug}`}
            aria-label={`Open ${product.name}`}
            className="w-7 h-7 rounded-full bg-stone-100 group-hover:bg-amber-700 text-stone-500 group-hover:text-white flex items-center justify-center shrink-0 transition-all duration-300 group-hover:rotate-12"
          >
            <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* Modern Spec Pills */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {product.specifications?.surfaceFinish && (
            <span className="bg-stone-100 text-stone-700 text-[11px] font-medium px-2.5 py-0.5 rounded-full">
              {product.specifications.surfaceFinish}
            </span>
          )}
          {product.specifications?.thickness && (
            <span className="bg-stone-100 text-stone-700 text-[11px] font-medium px-2.5 py-0.5 rounded-full">
              {product.specifications.thickness}
            </span>
          )}
          {product.specifications?.color && (
            <span className="bg-amber-50 text-amber-900 border border-amber-200/70 text-[11px] font-medium px-2.5 py-0.5 rounded-full truncate max-w-[140px]">
              {product.specifications.color}
            </span>
          )}
        </div>

        <p className="text-stone-500 text-xs leading-relaxed line-clamp-2 mb-4 mt-auto">
          {product.description}
        </p>

        {/* Bottom bar */}
        <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-stone-800">
            {product.price ? `₹${product.price}` : 'Price on Request'}
          </span>
          <button
            onClick={() => openInquiry(product.name)}
            className="btn-modern btn-modern-dark text-xs font-semibold px-4 py-2 flex items-center gap-1.5"
          >
            <Send size={12} /> Inquire
          </button>
        </div>
      </div>
    </div>
  )
}
