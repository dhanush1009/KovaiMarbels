import React, { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Send, Phone, MessageSquare, ShieldCheck, Check, Layers, Share2 } from 'lucide-react'
import { getProductBySlug, getRelatedProducts, products } from '../data/products'
import ProductCard from '../components/ProductCard'
import { useInquiry } from '../context/InquiryContext'

export default function ProductDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { openInquiry } = useInquiry()

  const product = getProductBySlug(slug)

  // Direct state for embedded form on detail page
  const [inlineForm, setInlineForm] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  })
  const [inlineSubmitted, setInlineSubmitted] = useState(false)
  const [activeImageIndex, setActiveImageIndex] = useState(0)

  useEffect(() => {
    setActiveImageIndex(0)
    setInlineSubmitted(false)
  }, [slug])

  if (!product) {
    return (
      <div className="pt-32 pb-20 text-center max-w-lg mx-auto px-4">
        <h2 className="text-2xl font-bold text-stone-900 mb-3">Product Not Found</h2>
        <p className="text-stone-600 text-sm mb-6">The requested marble or granite product could not be located.</p>
        <Link
          to="/products"
          className="btn-modern btn-modern-primary px-7 py-3 text-xs font-semibold uppercase tracking-wider inline-block"
        >
          Return to Product Catalog
        </Link>
      </div>
    )
  }

  const gallery = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image]
  const related = getRelatedProducts(product, 4)

  const handleInlineSubmit = (e) => {
    e.preventDefault()
    if (!inlineForm.name || !inlineForm.phone) {
      alert('Please provide your name and phone number')
      return
    }
    setInlineSubmitted(true)
  }

  const whatsappMessage = encodeURIComponent(
    `Hello Kovai Marbles & Granites, I am interested in ${product.name}. Please share price per sq.ft and availability.`
  )

  return (
    <div className="pt-24 lg:pt-28 bg-stone-50 min-h-screen">
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-stone-200 py-3">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-2 text-xs text-stone-500">
          <Link to="/" className="hover:text-amber-800">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-amber-800">Products</Link>
          <span>/</span>
          <Link to={`/${product.category}`} className="hover:text-amber-800 capitalize">{product.category}</Link>
          <span>/</span>
          <span className="text-stone-900 font-semibold truncate">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Back Link */}
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-amber-800 mb-6"
        >
          <ArrowLeft size={14} /> Back to Catalog
        </button>

        {/* Product Showcase & Spec Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-white p-6 sm:p-8 rounded-sm border border-stone-200 shadow-sm">
          {/* Gallery View (Left) */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative rounded overflow-hidden aspect-[4/3] bg-stone-100 border border-stone-200">
              <img
                src={gallery[activeImageIndex] || product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null
                  e.target.src = product.image || '/images/s-white.jpg'
                }}
              />
              {product.isNewArrival && (
                <span className="absolute top-3 left-3 bg-amber-700 text-white text-xs font-bold px-3 py-1 uppercase tracking-wider shadow">
                  New Arrival
                </span>
              )}
            </div>

            {/* Thumbnail selector if gallery has multiple photos */}
            {gallery.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-20 h-16 rounded overflow-hidden border-2 shrink-0 transition ${
                      activeImageIndex === idx ? 'border-amber-700' : 'border-stone-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${idx + 1}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null
                        e.target.src = product.image || '/images/s-white.jpg'
                      }}
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Fast actions below image */}
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/917313726756?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-modern btn-modern-whatsapp flex-1 inline-flex items-center justify-center gap-2 font-semibold py-2.5 px-4 text-xs"
              >
                <MessageSquare size={16} /> WhatsApp Inquiry
              </a>
              <a
                href="tel:+917313726756"
                className="btn-modern btn-modern-dark flex-1 inline-flex items-center justify-center gap-2 font-semibold py-2.5 px-4 text-xs"
              >
                <Phone size={15} /> Call: +91 73137 26756
              </a>
            </div>
          </div>

          {/* Details & Specs (Right) */}
          <div className="lg:col-span-6 space-y-6 flex flex-col">
            <div>
              <span className="text-amber-800 text-xs font-bold uppercase tracking-wider block mb-1">
                {product.category.toUpperCase()} · KOVAI MARBLES GRANITES
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 leading-tight">
                {product.name}
              </h1>
              <div className="mt-2 text-sm text-stone-700 font-semibold">
                Price: <span className="text-amber-800 font-bold">{product.price ? `₹${product.price}` : 'Price on Request (Contact for Wholesale Rate)'}</span>
              </div>
            </div>

            <p className="text-stone-600 text-sm leading-relaxed border-t border-stone-100 pt-4">
              {product.description}
            </p>

            {/* Comprehensive Specifications Table */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-stone-400 mb-3">
                Product Specifications
              </h3>
              <div className="border border-stone-200 rounded-sm overflow-hidden text-xs">
                <table className="w-full text-left">
                  <tbody>
                    {product.specifications?.color && (
                      <tr className="border-b border-stone-200 bg-stone-50/60">
                        <td className="py-2.5 px-3.5 font-semibold text-stone-500 w-1/3">Color</td>
                        <td className="py-2.5 px-3.5 font-medium text-stone-900">{product.specifications.color}</td>
                      </tr>
                    )}
                    {product.specifications?.surfaceFinish && (
                      <tr className="border-b border-stone-200">
                        <td className="py-2.5 px-3.5 font-semibold text-stone-500">Surface Finish</td>
                        <td className="py-2.5 px-3.5 font-medium text-stone-900">{product.specifications.surfaceFinish}</td>
                      </tr>
                    )}
                    {product.specifications?.thickness && (
                      <tr className="border-b border-stone-200 bg-stone-50/60">
                        <td className="py-2.5 px-3.5 font-semibold text-stone-500">Thickness</td>
                        <td className="py-2.5 px-3.5 font-medium text-stone-900">{product.specifications.thickness}</td>
                      </tr>
                    )}
                    {product.specifications?.size && (
                      <tr className="border-b border-stone-200">
                        <td className="py-2.5 px-3.5 font-semibold text-stone-500">Size / Dimensions</td>
                        <td className="py-2.5 px-3.5 font-medium text-stone-900">{product.specifications.size}</td>
                      </tr>
                    )}
                    {product.specifications?.application && (
                      <tr className="border-b border-stone-200 bg-stone-50/60">
                        <td className="py-2.5 px-3.5 font-semibold text-stone-500">Applications</td>
                        <td className="py-2.5 px-3.5 font-medium text-stone-900">{product.specifications.application}</td>
                      </tr>
                    )}
                    {product.specifications?.type && (
                      <tr className="border-b border-stone-200">
                        <td className="py-2.5 px-3.5 font-semibold text-stone-500">Stone Type</td>
                        <td className="py-2.5 px-3.5 font-medium text-stone-900">{product.specifications.type}</td>
                      </tr>
                    )}
                    {product.specifications?.minOrderQty && (
                      <tr className="bg-stone-50/60">
                        <td className="py-2.5 px-3.5 font-semibold text-stone-500">Minimum Order Qty</td>
                        <td className="py-2.5 px-3.5 font-medium text-stone-900">{product.specifications.minOrderQty}</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Inline Inquiry Trigger Button */}
            <div className="pt-2 mt-auto">
              <button
                onClick={() => openInquiry(product.name)}
                className="btn-modern btn-modern-primary w-full font-bold py-3.5 px-6 uppercase tracking-wider text-xs flex items-center justify-center gap-2"
              >
                <Send size={15} /> Send Inquiry for {product.name}
              </button>
            </div>
          </div>
        </div>

        {/* Embedded Inquiry Box */}
        <div className="mt-10 bg-white p-6 sm:p-8 rounded-sm border border-stone-200">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-stone-900 mb-1 text-center">
              Quick Price Quote for {product.name}
            </h3>
            <p className="text-stone-500 text-xs text-center mb-6">
              Fill in your details below and our team will provide a competitive wholesale or retail rate.
            </p>

            {inlineSubmitted ? (
              <div className="bg-emerald-50 border border-emerald-200 p-6 rounded text-center">
                <Check size={36} className="text-emerald-600 mx-auto mb-2" />
                <h4 className="font-bold text-emerald-900 text-base">Inquiry Sent Successfully!</h4>
                <p className="text-xs text-emerald-700 mt-1">
                  We have received your requirement for <strong>{product.name}</strong>. Our executive will call you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleInlineSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={inlineForm.name}
                      onChange={e => setInlineForm({ ...inlineForm, name: e.target.value })}
                      placeholder="e.g. Senthil Kumar"
                      className="w-full p-2.5 border border-stone-300 rounded focus:ring-1 focus:ring-amber-700 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">Contact Phone *</label>
                    <input
                      type="tel"
                      required
                      value={inlineForm.phone}
                      onChange={e => setInlineForm({ ...inlineForm, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full p-2.5 border border-stone-300 rounded focus:ring-1 focus:ring-amber-700 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Email Address (Optional)</label>
                  <input
                    type="email"
                    value={inlineForm.email}
                    onChange={e => setInlineForm({ ...inlineForm, email: e.target.value })}
                    placeholder="email@example.com"
                    className="w-full p-2.5 border border-stone-300 rounded focus:ring-1 focus:ring-amber-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Approximate Quantity / Requirement</label>
                  <textarea
                    rows={3}
                    value={inlineForm.message}
                    onChange={e => setInlineForm({ ...inlineForm, message: e.target.value })}
                    placeholder="Required sq ft, application (kitchen, flooring), or delivery address..."
                    className="w-full p-2.5 border border-stone-300 rounded focus:ring-1 focus:ring-amber-700 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-modern btn-modern-dark w-full font-bold py-3.5 uppercase tracking-wider text-xs"
                >
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-14">
            <h3 className="text-xl font-bold text-stone-900 mb-6">
              Related {product.category.toUpperCase()} Products
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {related.map(item => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
