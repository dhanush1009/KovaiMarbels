import React, { useState } from 'react'
import { MapPin, Phone, Clock, Send, CheckCircle2, MessageSquare, Building2, User, FileText } from 'lucide-react'
import { products } from '../data/products'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    product: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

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
  }

  const whatsappMessage = encodeURIComponent(
    `Hello Kovai Marbles Granites, my name is ${formData.name || 'a customer'}. I would like to inquire about: ${formData.product || 'Marbles, Granites & Full Body Tiles'}.`
  )

  return (
    <div className="pt-24 lg:pt-28 bg-stone-50">
      {/* Header Banner */}
      <section className="bg-stone-900 text-white py-14 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <span className="text-amber-400 text-xs font-semibold uppercase tracking-widest block mb-2">
            Contact Us
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Contact KOVAI MARBLES GRANITES
          </h1>
          <p className="text-stone-300 text-sm mt-2 max-w-2xl leading-relaxed">
            Trader, Wholesaler, Retailer and Supplier of premium marble, granite slabs, and full body tiles in Coimbatore, Tamil Nadu, India.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Contact Details & Business Info (Left 5 Cols) */}
            <div className="lg:col-span-5 space-y-6">
              {/* Primary Contact Card */}
              <div className="bg-white p-6 rounded-sm border border-stone-200 shadow-sm space-y-5">
                <div className="pb-3 border-b border-stone-100">
                  <h2 className="text-lg font-bold text-stone-900 flex items-center gap-2">
                    <Building2 size={18} className="text-amber-700" /> KOVAI MARBLES GRANITES
                  </h2>
                  <p className="text-xs text-stone-500 mt-1">
                    Trader, Wholesaler, Retailer &amp; Supplier · Established 1999
                  </p>
                </div>

                <div className="space-y-4 text-xs">
                  {/* Executive */}
                  <div className="flex items-start gap-3">
                    <User size={16} className="text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-stone-400 uppercase tracking-wider block font-semibold text-[10px]">Contact Person</span>
                      <span className="font-bold text-stone-900 text-sm">Mr Abhishek Mehta</span>
                      <span className="text-stone-500 block">CEO</span>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-3">
                    <MapPin size={16} className="text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-stone-400 uppercase tracking-wider block font-semibold text-[10px]">Address</span>
                      <span className="text-stone-800 leading-relaxed block font-medium">
                        Sf.No.360/2, Near J.M Hospital, Thadagam Road, Edayarpalayam, Thadagam Main Road, Coimbatore - 641025, Tamil Nadu, India
                      </span>
                    </div>
                  </div>

                  {/* Mobile */}
                  <div className="flex items-start gap-3">
                    <Phone size={16} className="text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-stone-400 uppercase tracking-wider block font-semibold text-[10px]">Mobile</span>
                      <a href="tel:07313726756" className="block text-stone-900 font-bold hover:text-amber-700 mt-0.5 text-sm">
                        07313726756
                      </a>
                    </div>
                  </div>

                  {/* GST */}
                  <div className="flex items-start gap-3">
                    <FileText size={16} className="text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-stone-400 uppercase tracking-wider block font-semibold text-[10px]">GST</span>
                      <span className="font-mono font-bold text-amber-900 text-xs block">33AEAPA8985N1Z5</span>
                    </div>
                  </div>

                  {/* Inquiry Scope */}
                  <div className="flex items-start gap-3">
                    <Clock size={16} className="text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-stone-400 uppercase tracking-wider block font-semibold text-[10px]">Inquiry Coverage</span>
                      <span className="text-stone-800 font-medium block">Accepts only Domestic inquiries</span>
                      <span className="text-stone-500 block">Mon–Sat: 9:00 AM – 7:00 PM</span>
                    </div>
                  </div>
                </div>

                {/* Fast Action Buttons */}
                <div className="pt-3 border-t border-stone-100 flex gap-3">
                  <a
                    href="tel:07313726756"
                    className="btn-modern btn-modern-primary flex-1 font-semibold py-2.5 text-center text-xs uppercase tracking-wider"
                  >
                    Call Now
                  </a>
                  <a
                    href={`https://wa.me/917313726756?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-modern btn-modern-whatsapp flex-1 font-semibold py-2.5 text-center text-xs uppercase tracking-wider flex items-center justify-center gap-1.5"
                  >
                    <MessageSquare size={14} /> WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Interactive Inquiry Form (Right 7 Cols) */}
            <div className="lg:col-span-7">
              <div className="bg-white p-6 sm:p-8 rounded-sm border border-stone-200 shadow-sm">
                <h2 className="text-xl font-bold text-stone-900 mb-1">
                  Tell Us Your Requirement
                </h2>
                <p className="text-stone-500 text-xs mb-6">
                  Please fill out the form below to get quotation, price list, and product availability. For an immediate response, call 07313726756.
                </p>

                {submitted ? (
                  <div className="bg-emerald-50 border border-emerald-200 p-8 rounded text-center">
                    <CheckCircle2 size={48} className="text-emerald-600 mx-auto mb-3" />
                    <h3 className="text-xl font-bold text-emerald-950 mb-1">Thank You! We Have Received Your Requirements</h3>
                    <p className="text-xs text-emerald-800 leading-relaxed max-w-md mx-auto mb-6">
                      For an immediate response, please call <strong>07313726756</strong>. Mr Abhishek Mehta&apos;s team will reply shortly with the best price.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false)
                        setFormData({ name: '', phone: '', email: '', product: '', message: '' })
                      }}
                      className="btn-modern btn-modern-dark text-xs font-semibold px-7 py-3 uppercase tracking-wider"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-semibold text-stone-700 mb-1">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={e => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Your full name"
                          className={`w-full p-2.5 border ${errors.name ? 'border-red-500' : 'border-stone-300'} rounded focus:ring-1 focus:ring-amber-700 focus:outline-none`}
                        />
                        {errors.name && <p className="text-red-500 text-[11px] mt-1">{errors.name}</p>}
                      </div>

                      <div>
                        <label className="block font-semibold text-stone-700 mb-1">
                          Mobile Number <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={e => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="07313726756"
                          className={`w-full p-2.5 border ${errors.phone ? 'border-red-500' : 'border-stone-300'} rounded focus:ring-1 focus:ring-amber-700 focus:outline-none`}
                        />
                        {errors.phone && <p className="text-red-500 text-[11px] mt-1">{errors.phone}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-semibold text-stone-700 mb-1">
                          Email Id
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={e => setFormData({ ...formData, email: e.target.value })}
                          placeholder="your.email@example.com"
                          className={`w-full p-2.5 border ${errors.email ? 'border-red-500' : 'border-stone-300'} rounded focus:ring-1 focus:ring-amber-700 focus:outline-none`}
                        />
                        {errors.email && <p className="text-red-500 text-[11px] mt-1">{errors.email}</p>}
                      </div>

                      <div>
                        <label className="block font-semibold text-stone-700 mb-1">
                          Product of Interest
                        </label>
                        <select
                          value={formData.product}
                          onChange={e => setFormData({ ...formData, product: e.target.value })}
                          className="w-full p-2.5 border border-stone-300 rounded focus:ring-1 focus:ring-amber-700 focus:outline-none bg-white"
                        >
                          <option value="">-- Select Product Variety --</option>
                          {products.map(p => (
                            <option key={p.id} value={p.name}>
                              {p.name}
                            </option>
                          ))}
                          <option value="General Marble & Granite Order">General Marble &amp; Granite Order</option>
                          <option value="Full Body Tiles Inquiry">Full Body Tiles Inquiry</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block font-semibold text-stone-700 mb-1">
                        Additional Detail / Quantity &amp; City
                      </label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={e => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Please mention quantity, unit, city/state, or specific stone requirements..."
                        className="w-full p-2.5 border border-stone-300 rounded focus:ring-1 focus:ring-amber-700 focus:outline-none"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="btn-modern btn-modern-primary w-full font-bold py-3.5 uppercase tracking-wider text-xs flex items-center justify-center gap-2"
                      >
                        <Send size={15} /> Send Inquiry
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Google Maps Location Section */}
          <div className="mt-12 bg-white p-6 rounded-sm border border-stone-200 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <MapPin size={20} className="text-amber-700" />
              <h3 className="font-bold text-stone-900 text-base">
                Showroom Location – Sf.No.360/2, Near J.M Hospital, Thadagam Road, Edayarpalayam, Coimbatore - 641025
              </h3>
            </div>
            <div className="w-full h-80 rounded overflow-hidden bg-stone-100 border border-stone-200">
              <iframe
                title="Kovai Marbles Granites Location"
                src="https://maps.google.com/maps?q=Sf.No.360/2,+Near+J.M+Hospital,+Thadagam+Road,+Edayarpalayam,+Coimbatore+641025&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
