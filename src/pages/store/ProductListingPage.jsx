import { useMemo, useState } from 'react'
import { Heart, ShoppingCart } from 'lucide-react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { SearchBar } from '../../components/common/SearchBar'
import { PageHeader } from '../../components/layout/PageHeader'
import { ProductVisual } from '../../components/store/ProductVisual'
import { DEMO_PRODUCTS, STORE_CATEGORIES } from '../../data/storeProducts'
import { cn } from '../../utils/cn'
import {
  addToCart,
  getCartCount,
  getFavoriteProductIds,
  toggleFavoriteProduct,
} from '../../utils/cartStorage'

/**
 * Store product listing screen with category filters, search, favorites, and cart actions.
 */
export function ProductListingPage() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCategoryId = searchParams.get('category') || 'all'

  const [searchQuery, setSearchQuery] = useState('')
  const [cartCount, setCartCount] = useState(() => getCartCount())
  const [favorites, setFavorites] = useState(() => getFavoriteProductIds())
  const [addedId, setAddedId] = useState(null)

  const activeCategoryTitle = useMemo(() => {
    if (activeCategoryId === 'all') return 'All Products'
    return (
      STORE_CATEGORIES.find((c) => c.id === activeCategoryId)?.title ||
      'All Products'
    )
  }, [activeCategoryId])

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return DEMO_PRODUCTS.filter((prod) => {
      const matchesCat =
        activeCategoryId === 'all' || prod.categoryId === activeCategoryId
      const matchesQuery =
        !query ||
        prod.name.toLowerCase().includes(query) ||
        prod.shortDesc.toLowerCase().includes(query) ||
        prod.categoryTitle.toLowerCase().includes(query)
      return matchesCat && matchesQuery
    })
  }, [activeCategoryId, searchQuery])

  const handleCategorySelect = (catId) => {
    if (catId === 'all') {
      setSearchParams({})
    } else {
      setSearchParams({ category: catId })
    }
  }

  const handleAddToCart = (e, product) => {
    e.stopPropagation()
    const next = addToCart(product, 1)
    setCartCount(getCartCount(next))
    setAddedId(product.id)
    setTimeout(() => setAddedId(null), 1500)
  }

  return (
    <div className="min-h-full">
      <PageHeader
        title={activeCategoryTitle}
        subtitle="Demonstration catalogue"
        showBack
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

      <main className="mx-auto max-w-5xl space-y-5 px-4 py-5 sm:px-6 sm:py-7">
        <SearchBar
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search demonstration products..."
        />

        {/* Category Filter Pills */}
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
          <button
            type="button"
            onClick={() => handleCategorySelect('all')}
            className={cn(
              'shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
              activeCategoryId === 'all'
                ? 'bg-primary text-white shadow-xs'
                : 'bg-white text-secondary border border-[#E2E8F0] hover:text-main',
            )}
          >
            All
          </button>
          {STORE_CATEGORIES.map((cat) => {
            const active = activeCategoryId === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategorySelect(cat.id)}
                className={cn(
                  'shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                  active
                    ? 'bg-primary text-white shadow-xs'
                    : 'bg-white text-secondary border border-[#E2E8F0] hover:text-main',
                )}
              >
                {cat.title}
              </button>
            )
          })}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-3">
          {filteredProducts.map((product) => {
            const isFav = favorites.has(product.id)
            return (
              <Card
                key={product.id}
                hoverable
                padding="sm"
                onClick={() => navigate(`/store/products/${product.id}`)}
                className="flex flex-col justify-between gap-3.5"
              >
                <div>
                  <div className="relative mb-3">
                    <ProductVisual
                      image={product.image}
                      alt={product.name}
                      type={product.visualType}
                      className="h-32 w-full"
                    />
                    {typeof product.originalPrice === 'number' && (
                      <Badge
                        variant="primary"
                        size="sm"
                        className="absolute top-2.5 left-2.5 bg-primary text-white"
                      >
                        Sale
                      </Badge>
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
                      className="absolute top-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-secondary shadow-xs hover:text-primary cursor-pointer"
                    >
                      <Heart
                        className={cn(
                          'h-4 w-4',
                          isFav && 'fill-primary text-primary',
                        )}
                      />
                    </button>
                  </div>

                  <p className="text-[11px] font-semibold text-primary">
                    {product.categoryTitle}
                  </p>
                  <h2 className="mt-0.5 text-sm font-bold text-main line-clamp-2">
                    {product.name}
                  </h2>
                  {product.date && (
                    <p className="mt-1 text-[11px] font-medium text-teal">
                      {product.date}
                    </p>
                  )}
                  <p className="mt-1 text-xs text-secondary line-clamp-2">
                    {product.shortDesc}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-base font-extrabold text-navy tabular-nums">
                        {typeof product.price === 'number'
                          ? `$${product.price.toLocaleString(undefined, {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}`
                          : 'Inquire'}
                      </span>
                      {typeof product.originalPrice === 'number' && (
                        <span className="text-[11px] text-secondary line-through tabular-nums">
                          ${product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                    <Badge variant="teal" size="sm" dot>
                      {product.availability}
                    </Badge>
                  </div>

                  <Button
                    variant="primary"
                    size="sm"
                    fullWidth
                    leftIcon={<ShoppingCart className="h-3.5 w-3.5" />}
                    onClick={(e) => handleAddToCart(e, product)}
                  >
                    {addedId === product.id ? 'Added to Cart' : 'Add to Cart'}
                  </Button>
                </div>
              </Card>
            )
          })}
        </div>

        {filteredProducts.length === 0 && (
          <Card className="py-10 text-center">
            <p className="text-sm font-medium text-secondary">
              No demonstration products match your filter.
            </p>
          </Card>
        )}
      </main>
    </div>
  )
}
