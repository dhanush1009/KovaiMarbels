import React, { useState, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search, Filter, SlidersHorizontal, ArrowUpDown } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { products, categories } from '../data/products'

export default function Products({ defaultCategory = 'all' }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const categoryFromUrl = searchParams.get('category') || defaultCategory

  const [activeCategory, setActiveCategory] = useState(categoryFromUrl)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('featured')
  const [visibleCount, setVisibleCount] = useState(12)

  // Sync if prop changes
  React.useEffect(() => {
    setActiveCategory(defaultCategory)
  }, [defaultCategory])

  const filteredProducts = useMemo(() => {
    return products.filter(item => {
      const matchesCategory =
        activeCategory === 'all' || item.category === activeCategory

      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.specifications?.color?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.specifications?.surfaceFinish?.toLowerCase().includes(searchQuery.toLowerCase())

      return matchesCategory && matchesSearch
    }).sort((a, b) => {
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name)
      if (sortBy === 'name-desc') return b.name.localeCompare(a.name)
      if (sortBy === 'newest') return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0)
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0)
    })
  }, [activeCategory, searchQuery, sortBy])

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId)
    setVisibleCount(12)
    if (catId === 'all') {
      searchParams.delete('category')
      setSearchParams(searchParams)
    } else {
      setSearchParams({ category: catId })
    }
  }

  const categoryTitle = {
    all: 'All Natural Stone & Tile Products',
    granite: 'Granite Slabs & Tiles Collection',
    marble: 'Indian & Imported Marble Collection',
    tiles: 'Full Body Tiles & Slab Collection',
  }[activeCategory] || 'Products Catalog'

  return (
    <div className="pt-24 lg:pt-28">
      {/* Banner */}
      <section className="bg-stone-900 text-white py-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <span className="text-amber-400 text-xs font-semibold uppercase tracking-widest block mb-2">
            Catalog & Sourcing
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {categoryTitle}
          </h1>
          <p className="text-stone-300 text-sm mt-2 max-w-2xl">
            Explore our curated selection of premium stone surfaces. Filter by stone category, finish, or search by variety.
          </p>
        </div>
      </section>

      {/* Main catalog */}
      <section className="py-12 bg-stone-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4">
          {/* Controls Bar */}
          <div className="bg-white p-4 rounded-sm border border-stone-200 mb-8 shadow-sm space-y-4">
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
              {/* Category buttons */}
              <div className="flex flex-wrap gap-2 w-full md:w-auto">
                <button
                  onClick={() => handleCategoryChange('all')}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-sm transition ${
                    activeCategory === 'all'
                      ? 'bg-amber-700 text-white'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  All ({products.length})
                </button>
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-sm transition ${
                      activeCategory === cat.id
                        ? 'bg-amber-700 text-white'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {cat.name} ({cat.count})
                  </button>
                ))}
              </div>

              {/* Search & Sort */}
              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                {/* Search */}
                <div className="relative flex-grow sm:w-64">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by stone or color..."
                    className="w-full pl-9 pr-3 py-2 text-xs border border-stone-300 rounded focus:outline-none focus:ring-1 focus:ring-amber-700"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 text-xs"
                    >
                      ×
                    </button>
                  )}
                </div>

                {/* Sort */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <ArrowUpDown size={15} className="text-stone-400" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="text-xs border border-stone-300 rounded px-2.5 py-2 focus:outline-none focus:ring-1 focus:ring-amber-700 bg-white"
                  >
                    <option value="featured">Featured First</option>
                    <option value="newest">New Arrivals First</option>
                    <option value="name-asc">Name (A – Z)</option>
                    <option value="name-desc">Name (Z – A)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Results count indicator */}
            <div className="text-xs text-stone-500 flex justify-between items-center border-t border-stone-100 pt-3">
              <span>Showing <strong>{Math.min(visibleCount, filteredProducts.length)}</strong> of <strong>{filteredProducts.length}</strong> matching products</span>
              {(searchQuery || activeCategory !== 'all') && (
                <button
                  onClick={() => {
                    setSearchQuery('')
                    handleCategoryChange('all')
                  }}
                  className="text-amber-800 hover:underline font-medium"
                >
                  Clear all filters
                </button>
              )}
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white p-12 text-center border border-stone-200 rounded-sm">
              <p className="text-stone-500 text-base mb-3">No products match your search or filter criteria.</p>
              <button
                onClick={() => {
                  setSearchQuery('')
                  handleCategoryChange('all')
                }}
                className="bg-amber-700 hover:bg-amber-800 text-white text-xs font-semibold px-5 py-2.5 uppercase tracking-wider rounded"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredProducts.slice(0, visibleCount).map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Load More Button */}
              {visibleCount < filteredProducts.length && (
                <div className="text-center mt-12">
                  <button
                    onClick={() => setVisibleCount(prev => prev + 12)}
                    className="bg-stone-900 hover:bg-amber-700 text-white font-semibold px-8 py-3 text-xs uppercase tracking-wider transition shadow"
                  >
                    Load More Products ({filteredProducts.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  )
}
