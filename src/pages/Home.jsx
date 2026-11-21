import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Phone, Send, CheckCircle, Shield, Award, Truck, ThumbsUp, Building2, Layers } from 'lucide-react'
import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'
import { getFeaturedProducts, getNewArrivals, categories } from '../data/products'
import { useInquiry } from '../context/InquiryContext'

export default function Home() {
  const { openInquiry } = useInquiry()
  const featured = getFeaturedProducts()
  const newArrivals = getNewArrivals()

  return (
    <div className="pt-24 lg:pt-28">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Featured Products Section */}
      <section className="py-16 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-amber-700 font-semibold text-xs uppercase tracking-widest block mb-2">
              Handpicked Selection
            </span>
            <h2 className="text-3xl font-extrabold text-stone-900 tracking-tight">
              Featured Marble & Granite Products
            </h2>
            <div className="w-16 h-1 bg-amber-700 mx-auto mt-3 mb-4" />
            <p className="text-stone-600 text-sm">
              Discover our premier line of polished natural granites and luxury stone slabs selected for exceptional beauty and enduring strength.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featured.slice(0, 8).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-stone-900 hover:bg-amber-700 text-white font-semibold px-8 py-3.5 text-sm uppercase tracking-wider transition-colors shadow"
            >
              View Full Product Catalog <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Company Introduction Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Visual presentation */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-lg overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="https://cpimg.tistatic.com/10662590/b/4/Ruby-Red-Granite-Slab..jpg"
                  alt="Kovai Marbles and Granites Coimbatore Showroom"
                  className="w-full h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-stone-900/30" />
                <div className="absolute bottom-6 left-6 right-6 bg-stone-950/90 backdrop-blur-sm p-4 text-white border-l-4 border-amber-600">
                  <p className="text-amber-400 font-bold text-xs uppercase tracking-widest">Coimbatore, Tamil Nadu</p>
                  <p className="font-semibold text-sm mt-0.5">Wholesale, Retail & Bulk Supply Across South India</p>
                </div>
              </div>

              {/* Experience badge */}
              <div className="absolute -top-5 -left-5 bg-amber-700 text-white p-5 rounded-md shadow-xl text-center hidden sm:block">
                <span className="block text-3xl font-black">25+</span>
                <span className="text-[11px] font-semibold uppercase tracking-wider">Years Since<br />1999</span>
              </div>
            </div>

            {/* Text description */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-amber-700 font-semibold text-xs uppercase tracking-widest">
                <Building2 size={16} /> About Kovai Marbles & Granites
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight leading-tight">
                Established in 1999 – Trusted Trader, Wholesaler & Supplier of Natural Stones
              </h2>

              <p className="text-stone-700 text-base leading-relaxed">
                Founded in <strong>1999</strong>, <strong>Kovai Marbles Granites</strong> has grown into a leading and reputed trader, wholesaler, retailer and supplier in Coimbatore, Tamil Nadu. Under the leadership of <strong>Mr. Abhishek Mehta (CEO)</strong>, our firm delivers uncompromising stone solutions for contemporary and traditional architectures.
              </p>

              <p className="text-stone-600 text-sm leading-relaxed">
                We supply an extensive portfolio of <strong>polished granite slabs, rough granite, Indian & imported marble, full-body tiles, and specialized outdoor tiles</strong>. Sourced meticulously from top quarries across the country, our materials ensure remarkable durability, distinct color consistency, and superior surface finishes.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex items-start gap-2.5">
                  <CheckCircle size={18} className="text-amber-700 shrink-0 mt-0.5" />
                  <span className="text-stone-700 text-sm">Residential & Commercial applications</span>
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
                  <span className="text-stone-700 text-sm">Dedicated customer service & technical guidance</span>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-4">
                <Link
                  to="/company-profile"
                  className="bg-amber-700 hover:bg-amber-800 text-white font-semibold px-6 py-3 text-sm transition"
                >
                  Read Full Company Profile
                </Link>
                <Link
                  to="/contact"
                  className="border-2 border-stone-800 hover:bg-stone-800 hover:text-white text-stone-800 font-semibold px-6 py-2.5 text-sm transition"
                >
                  Contact Our Team
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Product Categories Section */}
      <section className="py-16 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-amber-700 font-semibold text-xs uppercase tracking-widest block mb-2">
              Our Specializations
            </span>
            <h2 className="text-3xl font-extrabold text-stone-900 tracking-tight">
              Explore By Product Category
            </h2>
            <div className="w-16 h-1 bg-amber-700 mx-auto mt-3 mb-4" />
            <p className="text-stone-600 text-sm">
              From mirror-like polished granite slabs to exquisite imported marble and heavy-duty tiles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map(cat => (
              <div
                key={cat.id}
                className="group relative bg-white rounded-sm overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-stone-200">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-xl font-bold text-stone-900 group-hover:text-amber-800 transition-colors">
                      {cat.name}
                    </h3>
                    <span className="text-xs bg-stone-100 text-stone-700 px-2 py-0.5 rounded font-semibold">
                      {cat.count} Products
                    </span>
                  </div>
                  <p className="text-stone-600 text-xs leading-relaxed mb-5">
                    {cat.description}
                  </p>
                  <Link
                    to={`/${cat.slug}`}
                    className="mt-auto inline-flex items-center gap-2 text-amber-700 font-semibold text-sm hover:text-amber-900 transition-colors"
                  >
                    Explore {cat.name} <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Additional stones list */}
          <div className="mt-12 bg-white p-6 border border-stone-200 rounded-sm">
            <h4 className="text-base font-bold text-stone-900 mb-3 flex items-center gap-2">
              <Layers size={18} className="text-amber-700" /> Additional Natural Stones & Materials Supplied:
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
                  className="bg-stone-50 border border-stone-200 text-stone-700 px-3 py-1 rounded-full font-medium"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. New Arrivals Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-stone-200">
            <div>
              <span className="text-amber-700 font-semibold text-xs uppercase tracking-widest block mb-1">
                Fresh Inventory
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
                New Arrival Granite Slabs
              </h2>
            </div>
            <Link
              to="/granite"
              className="text-stone-700 hover:text-amber-700 font-semibold text-sm flex items-center gap-1 mt-3 md:mt-0"
            >
              View all granite arrivals <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {newArrivals.slice(0, 2).map(product => (
              <div
                key={product.id}
                className="bg-stone-50 border border-stone-200 p-6 rounded-sm flex flex-col sm:flex-row gap-6 items-center shadow-sm hover:shadow-lg transition-all"
              >
                <div className="w-full sm:w-48 h-48 shrink-0 overflow-hidden rounded bg-stone-200">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform"
                  />
                </div>
                <div className="space-y-3 flex-grow">
                  <span className="bg-amber-700 text-white text-[10px] font-bold px-2 py-0.5 uppercase tracking-wider">
                    New Arrival
                  </span>
                  <h3 className="text-xl font-bold text-stone-900">{product.name}</h3>
                  <p className="text-stone-600 text-xs leading-relaxed line-clamp-2">
                    {product.description}
                  </p>
                  <div className="text-xs text-stone-500 space-y-0.5">
                    <p><strong>Color:</strong> {product.specifications?.color}</p>
                    <p><strong>Finish:</strong> {product.specifications?.surfaceFinish}</p>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={() => openInquiry(product.name)}
                      className="bg-amber-700 hover:bg-amber-800 text-white text-xs font-semibold px-4 py-2 transition flex items-center gap-1.5"
                    >
                      <Send size={13} /> Send Inquiry
                    </button>
                    <Link
                      to={`/products/${product.slug}`}
                      className="border border-stone-400 hover:bg-stone-200 text-stone-800 text-xs font-semibold px-4 py-2 transition"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Choose Us Section */}
      <section className="py-20 bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-amber-400 font-semibold text-xs uppercase tracking-widest block mb-2">
              Our Core Strengths
            </span>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Why Choose Kovai Marbles & Granites
            </h2>
            <div className="w-16 h-1 bg-amber-600 mx-auto mt-3 mb-4" />
            <p className="text-stone-400 text-sm">
              With over two decades of direct industry experience in Coimbatore, we provide end-to-end supply reliability.
            </p>
          </div>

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
              <div
                key={i}
                className="bg-stone-800/80 border border-stone-700/60 p-6 rounded-sm hover:border-amber-600/60 transition-colors duration-300"
              >
                <div className="w-12 h-12 bg-amber-700/20 border border-amber-600/30 rounded flex items-center justify-center text-amber-400 mb-4">
                  <item.icon size={24} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-stone-400 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Inquiry CTA Section */}
      <section className="py-20 bg-gradient-to-r from-amber-900 via-stone-900 to-amber-950 text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 text-center relative z-10 space-y-6">
          <span className="bg-amber-600/30 border border-amber-500/50 text-amber-300 text-xs font-semibold px-3 py-1 uppercase tracking-widest rounded-full">
            Ready to Build Your Dream Project?
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Find the Perfect Stone for Your Space
          </h2>

          <p className="text-stone-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Explore our collection of premium marble, granite and surface solutions. Contact our team for product details, availability and pricing.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <button
              onClick={() => openInquiry('General Inquiry - CTA')}
              className="bg-amber-700 hover:bg-amber-800 text-white font-bold px-8 py-3.5 uppercase tracking-wider text-sm transition shadow-xl flex items-center gap-2"
            >
              <Send size={16} /> Send Inquiry
            </button>
            <a
              href="tel:+917313726756"
              className="bg-white hover:bg-stone-100 text-stone-900 font-bold px-8 py-3.5 uppercase tracking-wider text-sm transition shadow-xl flex items-center gap-2"
            >
              <Phone size={16} className="text-amber-700" /> Call Now: +91 73137 26756
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
