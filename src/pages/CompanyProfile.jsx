import React from 'react'
import { Link } from 'react-router-dom'
import { Award, CheckCircle2, Building, ShieldCheck, MapPin, Phone, Mail, FileText, User, ArrowRight } from 'lucide-react'
import { useInquiry } from '../context/InquiryContext'

export default function CompanyProfile() {
  const { openInquiry } = useInquiry()

  return (
    <div className="pt-24 lg:pt-28">
      {/* Page Header Banner */}
      <section className="bg-stone-900 text-white py-14 lg:py-18 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-900 to-amber-950 opacity-95" />
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-widest mb-3">
              <Award size={16} /> Established 1999 · Coimbatore
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Company Profile
            </h1>
            <p className="text-stone-300 text-base mt-4 leading-relaxed">
              Leading Trader, Wholesaler, Retailer and Supplier of high-grade natural granite slabs, Indian & imported marbles, and architectural full-body tiles.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Narrative */}
            <div className="lg:col-span-8 space-y-8">
              <div>
                <span className="text-amber-700 text-xs font-bold uppercase tracking-widest block mb-2">
                  Our Story & Heritage
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 mb-4">
                  About Kovai Marbles & Granites
                </h2>
                <div className="w-16 h-1 bg-amber-700 mb-6" />

                <div className="prose prose-stone max-w-none text-stone-700 space-y-4 text-sm sm:text-base leading-relaxed">
                  <p>
                    Established in <strong>1999</strong>, <strong>Kovai Marbles Granites</strong> has grown to become a distinguished name in the natural and engineered stone industry. Based in <strong>Coimbatore, Tamil Nadu, India</strong>, the company operates as a <strong>trader, wholesaler, retailer, and supplier</strong> of premium marble and granite products.
                  </p>
                  <p>
                    The product range includes <em>statuario soft full body slab, alexa calcutta matt full body tile, breccia atlanta full body tiles, calcutta brera gold full body tile, statuario soft balcony tiles, coin black granite tile, s white polished granite slab, and sira grey granite</em>. Each product is sourced with care to ensure quality, aesthetic appeal, and long-lasting performance.
                  </p>
                  <p>
                    Under the leadership of CEO <strong>Mr. Abhishek Mehta</strong>, though not a manufacturer, strong partnerships with top-tier producers ensure the supply chain remains robust and reliable. Whether building a luxury home, revamping a commercial space, or crafting a signature outdoor area, we provide trusted material solutions crafted for impact, endurance, and elegance.
                  </p>
                </div>
              </div>

              {/* Quality & Infrastructure */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                <div className="bg-stone-50 border border-stone-200 p-6 rounded-sm">
                  <div className="w-10 h-10 bg-amber-700 text-white rounded flex items-center justify-center mb-3">
                    <ShieldCheck size={20} />
                  </div>
                  <h3 className="font-bold text-stone-900 text-base mb-2">Quality Assurance</h3>
                  <p className="text-stone-600 text-xs leading-relaxed">
                    Every slab and tile lot is thoroughly inspected for dimensional precision, structural integrity, flawless surface polishing, and grain consistency before client delivery.
                  </p>
                </div>

                <div className="bg-stone-50 border border-stone-200 p-6 rounded-sm">
                  <div className="w-10 h-10 bg-amber-700 text-white rounded flex items-center justify-center mb-3">
                    <Building size={20} />
                  </div>
                  <h3 className="font-bold text-stone-900 text-base mb-2">Warehousing & Stocking</h3>
                  <p className="text-stone-600 text-xs leading-relaxed">
                    Our spacious stockyard facility in Coimbatore maintains a substantial reserve of diverse marble and granite slabs, facilitating immediate bulk dispatches for projects of all scales.
                  </p>
                </div>
              </div>

              {/* Core Offerings */}
              <div>
                <h3 className="text-xl font-bold text-stone-900 mb-4">
                  Comprehensive Stone & Surface Solutions
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-stone-700">
                  {[
                    'Polished, Flamed, Leather & Lapotra Finish Granite Slabs',
                    'Indian White & Exotic Imported Marbles',
                    'Full Body Tiles (Statuario, Calcutta, Breccia)',
                    'Heavy-Duty Anti-Slip Parking & Balcony Tiles',
                    'Kitchen Countertops, Vanity Tops & Table Tops',
                    'Staircase Steps, Window Sills & Wall Claddings',
                    'Natural Kota, Tandur, Mandana & Kadappa Stones',
                    'Tile Adhesives, Pastes & Epoxy Grouts',
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="text-amber-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Box */}
              <div className="bg-stone-900 text-white p-8 rounded-sm flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                  <h4 className="text-xl font-bold mb-1">Require Bulk Stone Supply or Project Quotes?</h4>
                  <p className="text-stone-400 text-xs">Our CEO Mr. Abhishek Mehta and sales specialists are ready to assist.</p>
                </div>
                <button
                  onClick={() => openInquiry('Company Profile Inquiry')}
                  className="btn-modern btn-modern-primary font-semibold px-7 py-3 text-xs uppercase tracking-wider shrink-0"
                >
                  Send Inquiry Now
                </button>
              </div>
            </div>

            {/* Right Quick Facts Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-stone-50 border border-stone-200 p-6 rounded-sm shadow-sm">
                <h3 className="text-base font-bold text-stone-900 pb-3 border-b border-stone-200 mb-4 flex items-center gap-2">
                  <FileText size={18} className="text-amber-700" /> Business Factsheet
                </h3>

                <dl className="space-y-3.5 text-xs">
                  <div>
                    <dt className="text-stone-400 font-semibold uppercase tracking-wider">Company Name</dt>
                    <dd className="text-stone-900 font-bold text-sm mt-0.5">KOVAI MARBLES GRANITES</dd>
                  </div>
                  <div className="border-t border-stone-200 pt-2.5">
                    <dt className="text-stone-400 font-semibold uppercase tracking-wider">Nature of Business</dt>
                    <dd className="text-stone-900 font-semibold mt-0.5">Trader, Wholesaler, Retailer, Supplier</dd>
                  </div>
                  <div className="border-t border-stone-200 pt-2.5">
                    <dt className="text-stone-400 font-semibold uppercase tracking-wider">Location</dt>
                    <dd className="text-stone-900 font-semibold mt-0.5">Coimbatore, Tamil Nadu, India</dd>
                  </div>
                  <div className="border-t border-stone-200 pt-2.5">
                    <dt className="text-stone-400 font-semibold uppercase tracking-wider">Year of Establishment</dt>
                    <dd className="text-stone-900 font-semibold mt-0.5">1999</dd>
                  </div>
                  <div className="border-t border-stone-200 pt-2.5">
                    <dt className="text-stone-400 font-semibold uppercase tracking-wider">No. of Employees</dt>
                    <dd className="text-stone-900 font-semibold mt-0.5">10</dd>
                  </div>
                  <div className="border-t border-stone-200 pt-2.5">
                    <dt className="text-stone-400 font-semibold uppercase tracking-wider">GST Number</dt>
                    <dd className="text-amber-800 font-mono font-bold mt-0.5">33AEAPA8985N1Z5</dd>
                  </div>
                  <div className="border-t border-stone-200 pt-2.5">
                    <dt className="text-stone-400 font-semibold uppercase tracking-wider">Banker</dt>
                    <dd className="text-stone-900 font-semibold mt-0.5">Kotak Mahindra Bank</dd>
                  </div>
                  <div className="border-t border-stone-200 pt-2.5">
                    <dt className="text-stone-400 font-semibold uppercase tracking-wider">Annual Turnover</dt>
                    <dd className="text-stone-900 font-semibold mt-0.5">INR 5 Crore</dd>
                  </div>
                </dl>
              </div>

              {/* Direct Contact Card */}
              <div className="bg-amber-900/10 border border-amber-800/20 p-6 rounded-sm space-y-4 text-xs">
                <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2">
                  <User size={16} className="text-amber-700" /> Direct Executive Contact
                </h4>
                <p className="text-stone-700">
                  <strong>Mr. Abhishek Mehta</strong><br />
                  <span className="text-stone-500">CEO · Accepts only Domestic inquiries</span>
                </p>
                <div className="space-y-2 pt-2 border-t border-amber-900/10">
                  <a href="tel:07313726756" className="flex items-center gap-2 text-stone-800 hover:text-amber-700 font-semibold">
                    <Phone size={14} className="text-amber-700" /> 07313726756
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
