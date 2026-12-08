import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Phone, Send, CheckCircle, Shield, Award, Truck, ThumbsUp, Building2, Layers } from 'lucide-react'
import Hero from '../components/Hero'
import ScrollingTicker from '../components/ScrollingTicker'
import ProductCard from '../components/ProductCard'
import { ScrollReveal, TextAnime, CountUp } from '../components/ScrollReveal'
import { getFeaturedProducts, getNewArrivals, categories } from '../data/products'
import { useInquiry } from '../context/InquiryContext'

export default function Home() {
  const { openInquiry } = useInquiry()
  const featured = getFeaturedProducts()
  const newArrivals = getNewArrivals()

  return (
    <div className="pt-24 lg:pt-28">
      {/* 1. Hero Slider Section */}
      <Hero />

      {/* Scrolling Marquee Ticker (AwaikenThemes Artistic signature) */}
      <ScrollingTicker />

      {/* 2. Featured Products Section */}
      <section className="py-16 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-amber-700 font-semibold text-xs uppercase tracking-widest block mb-2">
              Handpicked Selection
            </span>
            <TextAnime
              text="Featured Marble & Granite Products"
              className="text-3xl font-extrabold text-stone-900 tracking-tight"
            />
            <div className="w-16 h-1 bg-amber-700 mx-auto mt-3 mb-4" />
            <p className="text-stone-600 text-sm">
              Discover our premier line of polished natural granites and luxury stone slabs selected for exceptional beauty and enduring strength.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featured.slice(0, 8).map((product, idx) => (
              <ScrollReveal key={product.id} delay={(idx % 4) * 90}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="text-center mt-10">
            <Link
              to="/products"
              className="btn-modern btn-modern-dark inline-flex items-center gap-2 font-semibold px-8 py-3.5 text-sm uppercase tracking-wider"
            >
              View Full Product Catalog <ArrowRight size={16} />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. Company Introduction Section */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Visual presentation */}
            <div className="lg:col-span-5 relative">
              <ScrollReveal variant="image" className="rounded-lg shadow-2xl border-4 border-white">
                <img
                  src="/images/about-showroom.jpg"
                  alt="Kovai Marbles and Granites Coimbatore Showroom"
                  className="w-full h-[400px] object-cover"
                />
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-4 text-stone-900 border-l-4 border-amber-700 shadow-lg z-10">
                  <p className="text-amber-700 font-bold text-xs uppercase tracking-widest">Coimbatore, Tamil Nadu</p>
                  <p className="font-semibold text-sm mt-0.5">Wholesale, Retail &amp; Bulk Supply Across South India</p>
                </div>
              </ScrollReveal>

              {/* Experience badge */}
              <ScrollReveal
                variant="up"
                delay={200}
                className="absolute -top-5 -left-5 bg-amber-700 text-white p-5 rounded-md shadow-xl text-center hidden sm:block z-10"
              >
                <span className="block text-3xl font-black">
                  <CountUp end={25} suffix="+" />
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider">Years Since<br />1999</span>
              </ScrollReveal>
            </div>

            {/* Text description */}
            <ScrollReveal variant="right" className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-amber-700 font-semibold text-xs uppercase tracking-widest">
                <Building2 size={16} /> About Kovai Marbles Granites
              </div>

              <TextAnime
                text="Crafting Luxury with Statuario Soft, Alexa Calcutta, Breccia Atlanta, Calcutta Brera Gold, Coin Black, S White, and Sira Grey Redefines Elegance."
                className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight leading-tight"
              />

              <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                <strong>Kovai Marbles Granites</strong> stands as a trusted name when it comes to elegant and enduring surface solutions. As a trader, wholesaler, retailer, and supplier, the company brings together premium aesthetics and unmatched functionality in every product offering. From the classic beauty of statuario soft full body slab to the refined matte finish of alexa calcutta matt full body tile, breccia atlanta full body tiles, and calcutta brera gold full body tile, each piece reflects a dedication to quality, design, and durability.
              </p>

              <p className="text-stone-600 text-sm leading-relaxed">
                Special attention is given to solutions that serve both indoor and outdoor environments, such as statuario soft balcony tiles, coin black granite tile, s white polished granite slab, and sira grey granite. Though not a manufacturer, strong partnerships with top-tier producers ensure the supply chain remains robust and reliable. Every tile and slab undergoes a meticulous selection process to meet exacting standards.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex items-start gap-2.5">
                  <CheckCircle size={18} className="text-amber-700 shrink-0 mt-0.5" />
                  <span className="text-stone-700 text-sm">Residential &amp; Commercial applications</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle size={18} className="text-amber-700 shrink-0 mt-0.5" />
                  <span className="text-stone-700 text-sm">Competitive wholesale and retail pricing</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle size={18} className="text-amber-700 shrink-0 mt-0.5" />
                  <span className="text-stone-700 text-sm">Bulk supply with punctual dispatch</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle size={18} className="text-amber-700 shrink-0 mt-0.5" />
                  <span className="text-stone-700 text-sm">Dedicated customer service &amp; technical guidance</span>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-4">
                <Link
                  to="/company-profile"
                  className="btn-modern btn-modern-primary font-semibold px-7 py-3 text-sm"
                >
                  Read Full Company Profile
                </Link>
                <Link
                  to="/contact"
                  className="btn-modern btn-modern-outline font-semibold px-7 py-2.5 text-sm"
                >
                  Contact Our Team
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 4. Product Categories Section */}
      <section className="py-16 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-amber-700 font-semibold text-xs uppercase tracking-widest block mb-2">
              Our Specializations
            </span>
            <TextAnime
              text="Explore By Product Category"
              className="text-3xl font-extrabold text-stone-900 tracking-tight"
            />
            <div className="w-16 h-1 bg-amber-700 mx-auto mt-3 mb-4" />
            <p className="text-stone-600 text-sm">
              From mirror-like polished granite slabs to exquisite imported marble and heavy-duty tiles.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {categories.map((cat, idx) => (
              <ScrollReveal key={cat.id} delay={idx * 120}>
                <Link
                  to={`/${cat.slug}`}
                  className="anime-card group relative block rounded-2xl overflow-hidden h-[360px] shadow-md bg-stone-900"
                >
                  <div className="image-anime w-full h-full">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                  </div>
                  {/* Rich editorial bottom scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/35 to-transparent pointer-events-none" />

                  {/* Top floating count pill */}
                  <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-stone-900 text-[11px] font-bold px-3 py-1 rounded-full shadow z-10">
                    {cat.count} Varieties
                  </span>

                  {/* Bottom content overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4 z-10">
                    <div className="transform group-hover:-translate-y-1 transition-transform duration-300">
                      <h3 className="text-2xl font-extrabold text-white tracking-tight mb-1">
                        {cat.name}
                      </h3>
                      <p className="text-stone-300 text-xs leading-relaxed line-clamp-2 max-w-[240px]">
                        {cat.description}
                      </p>
                    </div>
                    <span className="w-11 h-11 rounded-full bg-white text-stone-900 group-hover:bg-amber-600 group-hover:text-white flex items-center justify-center shrink-0 shadow-lg transition-all duration-300 group-hover:rotate-45">
                      <ArrowRight size={18} />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          {/* Additional stones list */}
          <ScrollReveal delay={150} className="mt-12 bg-white p-6 border border-stone-200 rounded-sm">
            <h4 className="text-base font-bold text-stone-900 mb-3 flex items-center gap-2">
              <Layers size={18} className="text-amber-700" /> Additional Natural Stones &amp; Materials Supplied:
            </h4>
            <div className="flex flex-wrap gap-2 text-xs">
              {[
                'Kota Stone (Polished & Leather)',
                'Tandur Stone (Leather Finish)',
                'Shahabad Stone',
                'Mandana Stone',
                'Kadappa Stone',
                'Natural Sandstones',
                'Vitrified Floor Tiles',
                'Carving Tiles',
                'Bathroom & Kitchen Tiles',
                'Heavy Duty Parking Tiles',
                'Tile Adhesives & Epoxy Grouts',
              ].map((item, idx) => (
                <span
                  key={idx}
                  className="bg-stone-50 hover:bg-amber-50 hover:border-amber-300 border border-stone-200 text-stone-700 px-3 py-1 rounded-full font-medium transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. New Arrivals Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-stone-200">
            <div>
              <span className="text-amber-700 font-semibold text-xs uppercase tracking-widest block mb-1">
                Fresh Inventory
              </span>
              <TextAnime
                text="New Arrival Granite Slabs"
                className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight"
              />
            </div>
            <Link
              to="/granite"
              className="btn-anime text-stone-700 hover:text-amber-700 font-semibold text-sm flex items-center gap-1 mt-3 md:mt-0"
            >
              View all granite arrivals <ArrowRight size={15} />
            </Link>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {newArrivals.slice(0, 2).map((product, idx) => (
              <ScrollReveal key={product.id} delay={idx * 140}>
                <div className="anime-card group bg-white border border-stone-200/90 rounded-2xl overflow-hidden flex flex-col sm:flex-row items-stretch shadow-[0_4px_20px_-6px_rgba(28,25,23,0.08)]">
                  <div className="image-anime w-full sm:w-56 h-56 sm:h-auto shrink-0 overflow-hidden bg-stone-200 relative">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <span className="absolute top-3 left-3 bg-amber-700 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow z-10">
                      New Arrival
                    </span>
                  </div>
                  <div className="p-6 space-y-3 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-stone-900 group-hover:text-amber-700 transition-colors duration-300 mb-2">
                        {product.name}
                      </h3>
                      <p className="text-stone-600 text-xs leading-relaxed line-clamp-2 mb-3">
                        {product.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        <span className="bg-stone-100 text-stone-700 text-[11px] font-medium px-2.5 py-0.5 rounded-full">
                          {product.specifications?.color}
                        </span>
                        <span className="bg-amber-50 text-amber-800 text-[11px] font-medium px-2.5 py-0.5 rounded-full">
                          {product.specifications?.surfaceFinish}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2.5 pt-3 border-t border-stone-100">
                      <button
                        onClick={() => openInquiry(product.name)}
                        className="btn-modern btn-modern-primary text-xs font-semibold px-5 py-2 flex items-center gap-1.5"
                      >
                        <Send size={13} /> Send Inquiry
                      </button>
                      <Link
                        to={`/products/${product.slug}`}
                        className="btn-modern btn-modern-outline text-xs font-semibold px-5 py-2"
                      >
                        Details
                      </Link>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Choose Us Section */}
      <section className="py-20 bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-amber-400 font-semibold text-xs uppercase tracking-widest block mb-2">
              Our Core Strengths
            </span>
            <TextAnime
              text="Why Choose Kovai Marbles & Granites"
              className="text-3xl font-extrabold text-white tracking-tight"
            />
            <div className="w-16 h-1 bg-amber-600 mx-auto mt-3 mb-4" />
            <p className="text-stone-400 text-sm">
              With over two decades of direct industry experience in Coimbatore, we provide end-to-end supply reliability.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: 'Established Business Experience',
                desc: 'Serving Coimbatore and nationwide clients continuously since 1999 with a proven track record of dependability.',
              },
              {
                icon: Layers,
                title: 'Wide Product Selection',
                desc: 'Extensive inventory ranging from classic Sira Grey, Ruby Red to rare exotic granites, imported marbles, and vitrified tiles.',
              },
              {
                icon: Shield,
                title: 'Premium Quality Products',
                desc: 'Uniform grain, high compressive strength, exceptional scratch resistance, and mirror-level polish finishes.',
              },
              {
                icon: ThumbsUp,
                title: 'Reliable Quarry Sourcing',
                desc: 'Direct sourcing relationships with verified quarries in Karnataka, Andhra Pradesh, Rajasthan, and international origins.',
              },
              {
                icon: Truck,
                title: 'Bulk Supply Capabilities',
                desc: 'Capacity to furnish high-volume commercial projects, architectural contractors, and residential builders seamlessly.',
              },
              {
                icon: Phone,
                title: 'Dedicated Customer Support',
                desc: 'Personalized assistance by experienced stone consultants led by CEO Mr. Abhishek Mehta to fulfill project specifications.',
              },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={(i % 3) * 100}>
                <div className="anime-card-dark group bg-gradient-to-br from-stone-800/90 to-stone-900 border border-stone-700/60 p-7 rounded-2xl h-full flex flex-col">
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-12 h-12 bg-amber-700/20 border border-amber-500/30 rounded-xl flex items-center justify-center text-amber-400 group-hover:bg-amber-600 group-hover:text-white group-hover:scale-110 transition-all duration-300">
                      <item.icon size={22} />
                    </div>
                    <span className="text-2xl font-black text-stone-700 group-hover:text-amber-500/40 transition-colors duration-300 tabular-nums">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors duration-300 mb-2">{item.title}</h3>
                  <p className="text-stone-400 text-xs leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Inquiry CTA Section */}
      <section className="py-20 bg-gradient-to-r from-amber-900 via-stone-900 to-amber-950 text-white relative overflow-hidden">
        <ScrollReveal className="max-w-5xl mx-auto px-4 text-center relative z-10 space-y-6">
          <span className="bg-amber-600/30 border border-amber-500/50 text-amber-300 text-xs font-semibold px-3 py-1 uppercase tracking-widest rounded-full inline-block">
            Ready to Build Your Dream Project?
          </span>

          <TextAnime
            text="Find the Perfect Stone for Your Space"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight"
          />

          <p className="text-stone-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Explore our collection of premium marble, granite and surface solutions. Contact our team for product details, availability and pricing.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <button
              onClick={() => openInquiry('General Inquiry - CTA')}
              className="btn-modern btn-modern-primary font-bold px-8 py-3.5 uppercase tracking-wider text-sm flex items-center gap-2"
            >
              <Send size={16} /> Send Inquiry
            </button>
            <a
              href="tel:+917313726756"
              className="btn-modern btn-modern-white font-bold px-8 py-3.5 uppercase tracking-wider text-sm flex items-center gap-2"
            >
              <Phone size={16} className="text-amber-700" /> Call Now: +91 73137 26756
            </a>
          </div>
        </ScrollReveal>
      </section>
    </div>
  )
}
