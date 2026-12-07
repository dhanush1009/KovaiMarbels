import React from 'react'
import { Sparkles } from 'lucide-react'

const tickerItems = [
  'Granite Slabs & Tiles',
  'Indian & Imported Marble',
  'Full Body Vitrified Tiles',
  'S White Polished Granite',
  'Black Galaxy Granite',
  'Kota, Kadappa & Natural Stones',
  'Wholesale & Retail Since 1999',
  'Coimbatore, Tamil Nadu',
]

export default function ScrollingTicker() {
  return (
    <div className="bg-stone-900 text-stone-100 py-3.5 overflow-hidden border-y border-amber-700/40 marquee-container select-none">
      <div className="marquee-track">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {tickerItems.map((item, idx) => (
              <div key={`${dup}-${idx}`} className="flex items-center">
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] px-6 whitespace-nowrap hover:text-amber-400 transition-colors">
                  {item}
                </span>
                <Sparkles size={14} className="text-amber-500 shrink-0" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
