import React, { createContext, useContext, useState } from 'react'

const InquiryContext = createContext()

export function InquiryProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState('')

  const openInquiry = (productName = '') => {
    setSelectedProduct(productName)
    setIsOpen(true)
  }

  const closeInquiry = () => {
    setIsOpen(false)
    setSelectedProduct('')
  }

  return (
    <InquiryContext.Provider value={{ isOpen, selectedProduct, openInquiry, closeInquiry }}>
      {children}
    </InquiryContext.Provider>
  )
}

export function useInquiry() {
  const context = useContext(InquiryContext)
  if (!context) {
    throw new Error('useInquiry must be used within an InquiryProvider')
  }
  return context
}
