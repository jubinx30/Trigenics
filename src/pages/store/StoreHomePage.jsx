import { useMemo, useState } from 'react'
import { Heart, ShoppingCart, SlidersHorizontal } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { SearchBar } from '../../components/common/SearchBar'
import { PageHeader } from '../../components/layout/PageHeader'
import { SectionHeader } from '../../components/layout/SectionHeader'
import { ProductVisual } from '../../components/store/ProductVisual'
import { DEMO_PRODUCTS, STORE_CATEGORIES } from '../../data/storeProducts'
import { cn } from '../../utils/cn'
import {
  getCartCount,
  getFavoriteProductIds,
  toggleFavoriteProduct,
} from '../../utils/cartStorage'

/**
 * Modern minimalist Trigenics® Store landing screen matching the mobile reference layout.
 */
export function StoreHomePage() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [saleOnly, setSaleOnly] = useState(false)
  const [cartCount] = useState(() => getCartCount())
  const [favorites, setFavorites] = useState(() => getFavoriteProductIds())

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return DEMO_PRODUCTS.filter((prod) => {
      const matchesCat =
        selectedCategory === 'all' || prod.categoryId === selectedCategory
      const matchesSale = !saleOnly || typeof prod.originalPrice === 'number'
      const matchesQuery =
        !query ||
        prod.name.toLowerCase().includes(query) ||
        prod.categoryTitle.toLowerCase().includes(query) ||
        prod.shortDesc.toLowerCase().includes(query)
      return matchesCat && matchesSale && matchesQuery
    })
  }, [saleOnly, searchQuery, selectedCategory])

  const sectionTitle = useMemo(() => {
    if (saleOnly) return 'Special Offers'
    if (selectedCategory === 'all') return 'Featured Products'
    return (
      STORE_CATEGORIES.find((c) => c.id === selectedCategory)?.title ||
      'Featured Products'
    )
  }, [saleOnly, selectedCategory])

  return (
    <div className="min-h-full">
      <PageHeader
        showBrand
        title="Store"
        rightAction={
          <button
            type="button"
            aria-label="Shopping cart"
            onClick={() => navigate('/store/cart')}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl text-main transition-colors hover:bg-surface-muted cursor-pointer"
          >
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
        }
      />

      <main className="mx-auto w-full space-y-4 px-4 py-4">
        {/* Search Bar + Filter Toggle */}
        <div className="flex items-center gap-2.5">
          <SearchBar
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Explore Trigenics Store..."
            className="flex-1"
          />
          <button
            type="button"
            aria-label="Toggle sale filter"
            title="Show special offers only"
            onClick={() => setSaleOnly((prev) => !prev)}
            className={cn(
              'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer',
              saleOnly
                ? 'border-navy bg-navy text-white'
                : 'border-[#E2E8F0] bg-white text-main hover:bg-surface-muted',
            )}
          >
            <SlidersHorizontal className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-0.5">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={cn(
              'inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
              selectedCategory === 'all'
                ? 'bg-navy text-white shadow-xs'
                : 'border border-[#E2E8F0] bg-white text-main hover:bg-surface-muted',
            )}
          >
            {selectedCategory === 'all' ? 'All' : 'All'}
          </button>

          {STORE_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={cn(
                  'inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                  active
                    ? 'bg-navy text-white shadow-xs'
                    : 'border border-[#E2E8F0] bg-white text-main hover:bg-surface-muted',
                )}
              >
                <span>{cat.title}</span>
              </button>
            )
          })}
        </div>

        {/* Section Header */}
        <SectionHeader
          title={sectionTitle}
          actionLabel="See All"
          onAction={() =>
            navigate(
              selectedCategory === 'all'
                ? '/store/products'
                : `/store/products?category=${selectedCategory}`,
            )
          }
        />

        {/* Minimalist 2-Column Product Grid */}
        <div className="grid grid-cols-2 gap-3.5">
          {filteredProducts.map((product) => {
            const isFav = favorites.has(product.id)
            return (
              <div
                key={product.id}
                role="button"
                tabIndex={0}
                onClick={() => navigate(`/store/products/${product.id}`)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    navigate(`/store/products/${product.id}`)
                  }
                }}
                className="group flex flex-col gap-2 text-left cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-2xl">
                  <ProductVisual
                    image={product.image}
                    alt={product.name}
                    type={product.visualType}
                    className="h-36 w-full transition-transform duration-200 group-hover:scale-[1.02]"
                  />

                  {typeof product.originalPrice === 'number' && (
                    <span className="absolute top-2.5 left-2.5 rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
                      Sale
                    </span>
                  )}

                  <button
                    type="button"
                    aria-label={
                      isFav ? 'Remove from favorites' : 'Add to favorites'
                    }
                    onClick={(e) => {
                      e.stopPropagation()
                      setFavorites(toggleFavoriteProduct(product.id))
                    }}
                    className="absolute top-2.5 right-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-main shadow-xs transition-transform hover:scale-105 cursor-pointer"
                  >
                    <Heart
                      className={cn(
                        'h-3.5 w-3.5',
                        isFav && 'fill-[#EF4444] text-[#EF4444]',
                      )}
                    />
                  </button>
                </div>

                <div className="space-y-0.5 px-0.5">
                  <p className="text-[11px] font-medium text-secondary">
                    {product.categoryTitle}
                  </p>
                  <h2 className="text-xs font-bold leading-snug text-main line-clamp-2">
                    {product.name}
                  </h2>
                  <div className="flex items-baseline gap-1.5 pt-0.5">
                    <span className="text-xs font-extrabold text-navy tabular-nums">
                      {typeof product.price === 'number'
                        ? `$${product.price.toLocaleString(undefined, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}`
                        : 'Inquire'}
                    </span>
                    {typeof product.originalPrice === 'number' && (
                      <span className="text-[11px] font-medium text-[#EF4444]/80 line-through tabular-nums">
                        ${product.originalPrice.toLocaleString(undefined, {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {filteredProducts.length === 0 && (
          <div className="rounded-2xl bg-white p-8 text-center shadow-card">
            <p className="text-sm font-medium text-secondary">
              No products match your filter.
            </p>
          </div>
        )}
      </main>
    </div>
  )
}
