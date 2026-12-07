import React from 'react'
import { Link } from 'react-router-dom'
import { Phone, MapPin, Mail, Clock, ArrowRight } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-stone-900 text-gray-300">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Company info */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 bg-amber-700 flex items-center justify-center rounded-sm">
              <span className="text-white font-bold text-base">KM</span>
            </div>
            <div>
              <div className="font-bold text-white text-base leading-tight">Kovai Marbles</div>
              <div className="text-amber-500 text-xs font-medium leading-tight">& Granites</div>
            </div>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-5">
            Established in 1999, Kovai Marbles & Granites is a trusted trader, wholesaler, retailer and supplier of premium marble, granite and tiles in Coimbatore, Tamil Nadu.
          </p>
          <div className="flex gap-3">
            <a href="#" aria-label="Facebook" className="w-9 h-9 bg-stone-700 hover:bg-amber-700 flex items-center justify-center transition-colors">
              <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
              </svg>
            </a>
            <a href="#" aria-label="Instagram" className="w-9 h-9 bg-stone-700 hover:bg-amber-700 flex items-center justify-center transition-colors">
              <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a 
              href="https://wa.me/917313726756" 
              className="w-9 h-9 bg-stone-700 hover:bg-green-600 flex items-center justify-center transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-white font-bold text-base mb-5 relative pb-3 after:absolute after:bottom-0 after:left-0 after:w-10 after:h-0.5 after:bg-amber-700">
            Quick Links
          </h3>
          <ul className="space-y-2.5">
            {[
              { label: 'Home', path: '/' },
              { label: 'Company Profile', path: '/company-profile' },
              { label: 'All Products', path: '/products' },
              { label: 'Contact Us', path: '/contact' },
            ].map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="flex items-center gap-2 text-gray-400 hover:text-amber-400 transition-colors text-sm group"
                >
                  <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Product categories */}
        <div>
          <h3 className="text-white font-bold text-base mb-5 relative pb-3 after:absolute after:bottom-0 after:left-0 after:w-10 after:h-0.5 after:bg-amber-700">
            Our Products
          </h3>
          <ul className="space-y-2.5">
            {[
              { label: 'Granite Slabs & Tiles', path: '/granite' },
              { label: 'Marble', path: '/marble' },
              { label: 'Full Body Tiles', path: '/tiles' },
              { label: 'Natural Stone', path: '/products' },
              { label: 'Decorative Stone', path: '/products' },
              { label: 'Granite Slabs', path: '/granite' },
            ].map((link, i) => (
              <li key={i}>
                <Link
                  to={link.path}
                  className="flex items-center gap-2 text-gray-400 hover:text-amber-400 transition-colors text-sm group"
                >
                  <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h3 className="text-white font-bold text-base mb-5 relative pb-3 after:absolute after:bottom-0 after:left-0 after:w-10 after:h-0.5 after:bg-amber-700">
            Contact Us
          </h3>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <MapPin size={16} className="text-amber-500 mt-0.5 shrink-0" />
              <span className="text-gray-400 text-sm leading-relaxed">
                SF.No.360/2, Near J.M Hospital, Thadagam Road, Edayarpalayam, Coimbatore – 641025, Tamil Nadu, India.
              </span>
            </li>
            <li className="flex gap-3">
              <Phone size={16} className="text-amber-500 mt-0.5 shrink-0" />
              <div className="text-sm">
                <a href="tel:+919344233925" className="block text-gray-400 hover:text-amber-400 transition-colors">+91 93442 33925</a>
                <a href="tel:+919363102142" className="block text-gray-400 hover:text-amber-400 transition-colors">+91 93631 02142</a>
              </div>
            </li>
            <li className="flex gap-3">
              <Clock size={16} className="text-amber-500 mt-0.5 shrink-0" />
              <span className="text-gray-400 text-sm">Mon–Sat: 9:00 AM – 7:00 PM</span>
            </li>
          </ul>
          <div className="mt-5 text-xs text-gray-500">
            <span className="font-medium text-gray-400">GST No:</span> 33AEAPA8985N1Z5
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-stone-700 py-5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <span>© {currentYear} Kovai Marbles & Granites. All rights reserved.</span>
          <span>Trader · Wholesaler · Retailer · Supplier | Coimbatore, Tamil Nadu, India</span>
        </div>
      </div>
    </footer>
  )
}
