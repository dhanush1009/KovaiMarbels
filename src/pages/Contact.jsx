import React, { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare, Building2, FileText } from 'lucide-react'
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
    `Hello Kovai Marbles & Stones, my name is ${formData.name || 'a customer'}. I would like to inquire about: ${formData.product || 'Marbles, Granites & Natural Stones'}.`
  )

  return (
    <div className="pt-24 lg:pt-28 bg-stone-50">
      {/* Header Banner */}
      <section className="bg-stone-900 text-white py-14 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <span className="text-amber-400 text-xs font-semibold uppercase tracking-widest block mb-2">
            Get in Touch
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Contact Kovai Marbles &amp; Stones
          </h1>
          <p className="text-stone-300 text-sm mt-2 max-w-2xl leading-relaxed">
            Imported Marbles &amp; Granites, Indian Marble &amp; Granites, Kadappa - Kota &amp; All Natural Stones, Ceramic Tiles, Sanitarywares.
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
                    <Building2 size={18} className="text-amber-700" /> Kovai Marbles &amp; Stones (KMS)
                  </h2>
                  <p className="text-xs text-amber-800 font-semibold mt-0.5">
                    கோவை மார்பிள்ஸ் &amp; ஸ்டோன்ஸ்
                  </p>
                  <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">
                    Imported Marbles &amp; Granites, Indian Marble &amp; Granites, Kadappa - Kota &amp; All Natural Stones, Ceramic Tiles, Sanitarywares.
                  </p>
                </div>

                <div className="space-y-4 text-xs">
                  {/* Neelambur Branch Address */}
                  <div className="flex items-start gap-3">
                    <MapPin size={16} className="text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-stone-400 uppercase tracking-wider block font-semibold text-[10px]">Neelambur Branch</span>
                      <span className="text-stone-800 leading-relaxed block font-medium">
                        552/1, Avinashi Road, Neelambur, Coimbatore - 641 062.
                      </span>
                      <a href="tel:+919344233925" className="inline-block text-amber-800 font-bold hover:underline mt-0.5">
                        Cell: 93442 33925
                      </a>
                    </div>
                  </div>

                  {/* Head Office Address */}
                  <div className="flex items-start gap-3">
                    <MapPin size={16} className="text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-stone-400 uppercase tracking-wider block font-semibold text-[10px]">Head Office (H.O)</span>
                      <span className="text-stone-800 leading-relaxed block font-medium">
                        H.O: 360/2, Thadagam Road, Coimbatore - 641 025.
                      </span>
                      <a href="tel:+919363102142" className="inline-block text-amber-800 font-bold hover:underline mt-0.5">
                        Cell: 93631 02142
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-3">
                    <Phone size={16} className="text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-stone-400 uppercase tracking-wider block font-semibold text-[10px]">Cell Numbers</span>
                      <div className="space-y-1 mt-0.5">
                        <a href="tel:+919344233925" className="block text-stone-900 font-bold hover:text-amber-700">
                          +91 93442 33925 (Neelambur)
                        </a>
                        <a href="tel:+919363102142" className="block text-stone-900 font-bold hover:text-amber-700">
                          +91 93631 02142 (H.O)
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-3">
                    <Mail size={16} className="text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-stone-400 uppercase tracking-wider block font-semibold text-[10px]">E-Mail</span>
                      <a
                        href="mailto:kovaimarbles.stones@gmail.com"
                        className="text-stone-900 font-bold hover:text-amber-700 break-all"
                      >
                        kovaimarbles.stones@gmail.com
                      </a>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-3">
                    <Clock size={16} className="text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-stone-400 uppercase tracking-wider block font-semibold text-[10px]">Business Working Hours</span>
                      <span className="text-stone-800 font-medium">Monday to Saturday: 9:00 AM – 7:00 PM</span>
                      <span className="text-stone-500 block">Sunday: By Prior Appointment</span>
                    </div>
                  </div>

                  {/* GST */}
                  <div className="flex items-start gap-3">
                    <FileText size={16} className="text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-stone-400 uppercase tracking-wider block font-semibold text-[10px]">GST No.</span>
                      <span className="font-mono font-bold text-amber-900 text-xs block">33AATFK3123B1ZQ</span>
                    </div>
                  </div>
                </div>

                {/* Fast Action Buttons */}
                <div className="pt-3 border-t border-stone-100 flex gap-3">
                  <a
                    href="tel:+919363102142"
                    className="flex-1 bg-amber-700 hover:bg-amber-800 text-white font-semibold py-2.5 text-center text-xs uppercase tracking-wider transition rounded"
                  >
                    Call Now
                  </a>
                  <a
                    href={`https://wa.me/919363102142?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 text-center text-xs uppercase tracking-wider transition rounded flex items-center justify-center gap-1.5"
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
                  Send Your Stone Requirement
                </h2>
                <p className="text-stone-500 text-xs mb-6">
                  Please fill out the form below. We will provide detailed slab pricing, availability, and delivery schedules.
                </p>

                {submitted ? (
                  <div className="bg-emerald-50 border border-emerald-200 p-8 rounded text-center">
                    <CheckCircle2 size={48} className="text-emerald-600 mx-auto mb-3" />
                    <h3 className="text-xl font-bold text-emerald-950 mb-1">Inquiry Successfully Received!</h3>
                    <p className="text-xs text-emerald-800 leading-relaxed max-w-md mx-auto mb-6">
                      Thank you for contacting Kovai Marbles &amp; Stones. Our team will review your request and contact you within business hours.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false)
                        setFormData({ name: '', phone: '', email: '', product: '', message: '' })
                      }}
                      className="bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold px-6 py-2.5 uppercase tracking-wider rounded"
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
                          Phone Number <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={e => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 93631 02142"
                          className={`w-full p-2.5 border ${errors.phone ? 'border-red-500' : 'border-stone-300'} rounded focus:ring-1 focus:ring-amber-700 focus:outline-none`}
                        />
                        {errors.phone && <p className="text-red-500 text-[11px] mt-1">{errors.phone}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-semibold text-stone-700 mb-1">
                          Email Address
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
                          <option value="General Marble & Granite Order">General Marble & Granite Order</option>
                          <option value="Bulk Tiles Inquiry">Bulk Tiles Inquiry</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block font-semibold text-stone-700 mb-1">
                        Message / Project Specifications
                      </label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={e => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Please mention your approximate area (sq ft), application (kitchen, flooring, exterior), or specific finishes..."
                        className="w-full p-2.5 border border-stone-300 rounded focus:ring-1 focus:ring-amber-700 focus:outline-none"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full bg-amber-700 hover:bg-amber-800 text-white font-bold py-3 uppercase tracking-wider text-xs transition flex items-center justify-center gap-2 rounded shadow"
                      >
                        <Send size={15} /> Submit Inquiry
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Google Maps Location Section */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-sm border border-stone-200 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <MapPin size={20} className="text-amber-700" />
                <h3 className="font-bold text-stone-900 text-base">Head Office (H.O) – Thadagam Road, Coimbatore</h3>
              </div>
              <div className="w-full h-72 rounded overflow-hidden bg-stone-100 border border-stone-200">
                <iframe
                  title="Kovai Marbles & Stones Head Office Location"
                  src="https://maps.google.com/maps?q=360/2,+Thadagam+Road,+Coimbatore+641025&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div className="bg-white p-6 rounded-sm border border-stone-200 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <MapPin size={20} className="text-amber-700" />
                <h3 className="font-bold text-stone-900 text-base">Branch Showroom – Avinashi Road, Neelambur</h3>
              </div>
              <div className="w-full h-72 rounded overflow-hidden bg-stone-100 border border-stone-200">
                <iframe
                  title="Kovai Marbles & Stones Neelambur Branch Location"
                  src="https://maps.google.com/maps?q=552/1,+Avinashi+Road,+Neelambur,+Coimbatore+641062&t=&z=15&ie=UTF8&iwloc=&output=embed"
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
        </div>
      </section>
    </div>
  )
}
