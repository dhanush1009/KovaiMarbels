import React, { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import InquiryModal from './components/InquiryModal'
import { InquiryProvider } from './context/InquiryContext'

import Home from './pages/Home'
import CompanyProfile from './pages/CompanyProfile'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Contact from './pages/Contact'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

export default function App() {
  return (
    <InquiryProvider>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-white text-stone-900">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/company-profile" element={<CompanyProfile />} />
            <Route path="/products" element={<Products defaultCategory="all" />} />
            <Route path="/granite" element={<Products defaultCategory="granite" />} />
            <Route path="/marble" element={<Products defaultCategory="marble" />} />
            <Route path="/tiles" element={<Products defaultCategory="tiles" />} />
            <Route path="/products/:slug" element={<ProductDetail />} />
            <Route path="/contact" element={<Contact />} />
            {/* Fallback route */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
        <InquiryModal />
      </div>
    </InquiryProvider>
  )
}
