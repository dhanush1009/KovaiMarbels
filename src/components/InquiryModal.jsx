import React, { useState, useEffect } from 'react'
import { X, Send, CheckCircle2, Phone, MessageSquare } from 'lucide-react'
import { useInquiry } from '../context/InquiryContext'
import { products } from '../data/products'

export default function InquiryModal() {
  const { isOpen, selectedProduct, closeInquiry } = useInquiry()
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    product: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (selectedProduct) {
      setFormData(prev => ({ ...prev, product: selectedProduct }))
    }
  }, [selectedProduct])

  if (!isOpen) return null

  const validate = () => {
    const errs = {}
    if (!formData.name.trim()) errs.name = 'Please enter your name'
    if (!formData.phone.trim()) {
      errs.phone = 'Please enter your phone number'
    } else if (!/^[0-9+\s-]{8,15}$/.test(formData.phone.trim())) {
      errs.phone = 'Please enter a valid phone number'
    }
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address'
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    setSubmitted(true)
    setTimeout(() => {
      // Keep success message visible briefly before resetting
    }, 500)
  }

  const handleClose = () => {
    setSubmitted(false)
    setFormData({ name: '', phone: '', email: '', product: '', message: '' })
    setErrors({})
    closeInquiry()
  }

  const whatsappMessage = encodeURIComponent(
    `Hello Kovai Marbles & Granites, I am interested in: ${formData.product || selectedProduct || 'Natural Stones/Tiles'}. My name is ${formData.name || 'a customer'}. Please share pricing and availability.`
  )

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-white rounded-lg shadow-2xl max-w-lg w-full overflow-hidden relative border border-amber-900/10"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-stone-900 via-stone-800 to-amber-950 p-5 text-white flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold tracking-wide">Send Product Inquiry</h3>
            <p className="text-amber-300 text-xs mt-0.5">Kovai Marbles & Granites · Coimbatore</p>
          </div>
          <button 
            onClick={handleClose}
            className="text-stone-400 hover:text-white transition-colors p-1 rounded-md"
            aria-label="Close dialog"
          >
            <X size={22} />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center">
            <CheckCircle2 size={56} className="text-emerald-600 mx-auto mb-4 animate-bounce" />
            <h4 className="text-2xl font-bold text-gray-900 mb-2">Inquiry Submitted Successfully!</h4>
            <p className="text-gray-600 text-sm mb-6 leading-relaxed">
              Thank you for reaching out to Kovai Marbles & Granites. Our team will contact you shortly with the best quote and product details.
            </p>
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-md mb-6 text-left text-sm text-stone-800">
              <p><strong>Selected Product:</strong> {formData.product || 'General Inquiry'}</p>
              <p><strong>Contact Person:</strong> Mr. Abhishek Mehta (CEO)</p>
              <p><strong>Direct Helpline:</strong> +91 73137 26756</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={`https://wa.me/917313726756?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-5 py-2.5 rounded text-sm transition"
              >
                <MessageSquare size={16} /> Continue on WhatsApp
              </a>
              <button
                onClick={handleClose}
                className="bg-stone-800 hover:bg-stone-900 text-white font-medium px-5 py-2.5 rounded text-sm transition"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Selected Product / Requirement <span className="text-amber-700">*</span>
              </label>
              <select
                value={formData.product}
                onChange={e => setFormData({ ...formData, product: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-amber-600 focus:outline-none"
              >
                <option value="">-- Select Product or General Inquiry --</option>
                {products.map(p => (
                  <option key={p.id} value={p.name}>
                    {p.name} ({p.category.toUpperCase()})
                  </option>
                ))}
                <option value="General Marble & Granite Slabs Inquiry">General Marble & Granite Slabs Inquiry</option>
                <option value="Full Body Tiles Bulk Order">Full Body Tiles Bulk Order</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Your Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Ramesh Kumar"
                  className={`w-full px-3 py-2 text-sm border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded focus:ring-2 focus:ring-amber-600 focus:outline-none`}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className={`w-full px-3 py-2 text-sm border ${errors.phone ? 'border-red-500' : 'border-gray-300'} rounded focus:ring-2 focus:ring-amber-600 focus:outline-none`}
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Email Address (Optional)
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                placeholder="your.email@example.com"
                className={`w-full px-3 py-2 text-sm border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded focus:ring-2 focus:ring-amber-600 focus:outline-none`}
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Message / Quantity / Dimensions
              </label>
              <textarea
                rows={3}
                value={formData.message}
                onChange={e => setFormData({ ...formData, message: e.target.value })}
                placeholder="Specify your required sq. ft, application (flooring, countertop), or preferred finish..."
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-amber-600 focus:outline-none"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                className="flex-1 bg-amber-700 hover:bg-amber-800 text-white font-semibold py-2.5 px-4 rounded text-sm transition flex items-center justify-center gap-2 shadow-md hover:shadow"
              >
                <Send size={15} /> Submit Inquiry
              </button>
              <a
                href={`https://wa.me/917313726756?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2.5 px-4 rounded text-sm transition flex items-center justify-center gap-2"
              >
                <MessageSquare size={15} /> WhatsApp
              </a>
            </div>

            <div className="text-center pt-2 border-t border-gray-100 flex items-center justify-center gap-2 text-xs text-gray-500">
              <Phone size={13} className="text-amber-700" />
              <span>Or call directly:</span>
              <a href="tel:+917313726756" className="font-semibold text-amber-800 hover:underline">
                +91 73137 26756
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
