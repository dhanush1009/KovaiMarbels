import React from 'react'
import { Link } from 'react-router-dom'
import { Eye, Send } from 'lucide-react'
import { useInquiry } from '../context/InquiryContext'

export default function ProductCard({ product }) {
  const { openInquiry } = useInquiry()

  return (
    <div className="product-card bg-white border border-gray-200 rounded-sm shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full group">
      {/* Image container */}
      <div className="relative overflow-hidden aspect-[4/3] bg-stone-100">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            // Fallback gracefully if an external CDN has temporary network glitch
            e.target.onerror = null
            e.target.src = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80'
          }}
        />

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
          {product.isNewArrival && (
            <span className="bg-amber-700 text-white text-[11px] font-bold px-2.5 py-0.5 uppercase tracking-wider shadow">
              New Arrival
            </span>
          )}
          {product.category && (
            <span className="bg-stone-900/80 backdrop-blur-xs text-white text-[10px] font-medium px-2 py-0.5 uppercase tracking-wider">
              {product.category}
            </span>
          )}
        </div>

        {/* Quick action overlay */}
        <div className="absolute inset-0 bg-stone-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <Link
            to={`/products/${product.slug}`}
            className="bg-white hover:bg-stone-100 text-stone-900 p-2.5 rounded-full shadow-lg transform -translate-y-2 group-hover:translate-y-0 transition-all duration-300"
            title="View Details"
          >
            <Eye size={18} />
          </Link>
          <button
            onClick={() => openInquiry(product.name)}
            className="bg-amber-700 hover:bg-amber-800 text-white p-2.5 rounded-full shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all duration-300"
            title="Send Inquiry"
          >
            <Send size={17} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <Link to={`/products/${product.slug}`}>
          <h3 className="font-bold text-gray-900 text-base leading-snug mb-1.5 group-hover:text-amber-800 transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>

        {/* Key specifications snippet */}
        <div className="text-xs text-stone-600 mb-3 space-y-1">
          {product.specifications?.surfaceFinish && (
            <p className="flex justify-between border-b border-gray-100 pb-1">
              <span className="text-gray-400">Finish:</span>
              <span className="font-medium text-stone-800">{product.specifications.surfaceFinish}</span>
            </p>
          )}
          {product.specifications?.thickness && (
            <p className="flex justify-between border-b border-gray-100 pb-1">
              <span className="text-gray-400">Thickness:</span>
              <span className="font-medium text-stone-800">{product.specifications.thickness}</span>
            </p>
          )}
          {product.specifications?.color && (
            <p className="flex justify-between border-b border-gray-100 pb-1">
              <span className="text-gray-400">Color:</span>
              <span className="font-medium text-stone-800">{product.specifications.color}</span>
            </p>
          )}
        </div>

        <p className="text-gray-500 text-xs line-clamp-2 mb-4 mt-auto">
          {product.description}
        </p>

        {/* Price & Action */}
        <div className="pt-2 border-t border-gray-100 flex items-center justify-between gap-2">
          <div className="text-xs font-semibold text-amber-800">
            {product.price ? `₹${product.price}` : 'Price on Request'}
          </div>
          <button
            onClick={() => openInquiry(product.name)}
            className="bg-stone-900 hover:bg-amber-700 text-white text-xs font-medium px-3.5 py-1.5 transition-colors duration-200 flex items-center gap-1.5"
          >
            <Send size={12} /> Send Inquiry
          </button>
        </div>
      </div>
    </div>
  )
}
