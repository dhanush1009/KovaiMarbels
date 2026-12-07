import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone, ChevronDown } from 'lucide-react'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Company Profile', path: '/company-profile' },
  {
    label: 'Products',
    path: '/products',
    dropdown: [
      { label: 'All Products', path: '/products' },
      { label: 'Granite', path: '/granite' },
      { label: 'Marble', path: '/marble' },
      { label: 'Full Body Tiles', path: '/tiles' },
    ],
  },
  { label: 'Contact Us', path: '/contact' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const dropdownRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setDropdownOpen(false)
  }, [location])

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const isActive = (path) => location.pathname === path

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md' : 'bg-white shadow-sm'}`}>
      {/* Top bar */}
      <div className="bg-stone-800 text-white py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <span className="hidden md:block text-stone-300">Premium Marble, Granite & Tile Supplier in Coimbatore</span>
          <div className="flex items-center gap-4">
            <a href="tel:+9193442 33925" className="flex items-center gap-1.5 hover:text-amber-400 transition-colors">
              <Phone size={13} />
              <span>+91  93442 33925</span>
            </a>
            <a href="tel:+919363102142" className="flex items-center gap-1.5 hover:text-amber-400 transition-colors">
              <Phone size={13} />
              <span>+91 93631 02142</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="bg-white px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-amber-700 flex items-center justify-center rounded-sm">
              <span className="text-white font-bold text-lg">KM</span>
            </div>
            <div>
              <div className="font-bold text-gray-900 text-lg leading-tight">Kovai Marbles</div>
              <div className="text-amber-700 text-sm font-medium leading-tight">& Granites</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.dropdown ? (
                <div key={link.label} className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className={`flex items-center gap-1 px-4 py-2 font-medium transition-colors hover:text-amber-700 ${isActive(link.path) ? 'text-amber-700' : 'text-gray-700'}`}
                  >
                    {link.label}
                    <ChevronDown size={16} className={`transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {dropdownOpen && (
                    <div className="absolute top-full left-0 mt-1 w-52 bg-white shadow-xl border border-gray-100 z-50">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          className="block px-5 py-3 text-gray-700 hover:bg-amber-50 hover:text-amber-700 transition-colors border-b border-gray-50 last:border-0 font-medium text-sm"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 font-medium transition-colors hover:text-amber-700 ${isActive(link.path) ? 'text-amber-700 border-b-2 border-amber-700' : 'text-gray-700'}`}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+917313726756"
              className="hidden md:flex items-center gap-2 bg-amber-700 hover:bg-amber-800 text-white px-5 py-2.5 font-semibold text-sm transition-colors"
            >
              <Phone size={15} />
              Call Now
            </a>
            <Link
              to="/contact"
              className="hidden md:block border-2 border-amber-700 text-amber-700 hover:bg-amber-700 hover:text-white px-5 py-2 font-semibold text-sm transition-colors"
            >
              Get Quote
            </Link>
            <button
              className="lg:hidden p-2 text-gray-700 hover:text-amber-700"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg">
          {navLinks.map((link) =>
            link.dropdown ? (
              <div key={link.label}>
                <div className="px-5 py-3 font-semibold text-gray-800 bg-gray-50 text-sm uppercase tracking-wider">
                  {link.label}
                </div>
                {link.dropdown.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="block px-8 py-3 text-gray-700 hover:bg-amber-50 hover:text-amber-700 border-b border-gray-100"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            ) : (
              <Link
                key={link.path}
                to={link.path}
                className={`block px-5 py-3.5 font-medium border-b border-gray-100 hover:bg-amber-50 hover:text-amber-700 ${isActive(link.path) ? 'text-amber-700 bg-amber-50' : 'text-gray-700'}`}
              >
                {link.label}
              </Link>
            )
          )}
          <div className="px-5 py-4 flex gap-3">
            <a href="tel:+917313726756" className="flex-1 flex items-center justify-center gap-2 bg-amber-700 text-white py-3 font-semibold">
              <Phone size={16} /> Call Now
            </a>
            <Link to="/contact" className="flex-1 flex items-center justify-center border-2 border-amber-700 text-amber-700 py-3 font-semibold">
              Get Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
