import { useMemo, useState } from 'react'
import { CheckCircle2, Minus, Plus, ShoppingCart } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { PageHeader } from '../../components/layout/PageHeader'
import { SectionHeader } from '../../components/layout/SectionHeader'
import { ProductVisual } from '../../components/store/ProductVisual'
import { DEMO_PRODUCTS, getProductById } from '../../data/storeProducts'
import { addToCart, getCartCount } from '../../utils/cartStorage'

/**
 * Product details screen with quantity selector, availability, and related products.
 */
export function ProductDetailPage() {
  const { productId } = useParams()
  const navigate = useNavigate()

  const product = useMemo(() => getProductById(productId), [productId])
  const [quantity, setQuantity] = useState(1)
  const [cartCount, setCartCount] = useState(() => getCartCount())
  const [justAdded, setJustAdded] = useState(false)

  const relatedProducts = useMemo(
    () => DEMO_PRODUCTS.filter((p) => p.id !== productId).slice(0, 2),
    [productId],
  )

  if (!product) {
    return (
      <div className="min-h-full">
        <PageHeader title="Product Details" showBack />
        <main className="mx-auto max-w-3xl px-4 py-8">
          <Card className="py-8 text-center space-y-4">
            <p className="text-sm text-secondary">Product not found.</p>
            <Button onClick={() => navigate('/store/products')}>
              Back to Store
            </Button>
          </Card>
        </main>
      </div>
    )
  }

  const handleAdd = () => {
    const next = addToCart(product, quantity)
    setCartCount(getCartCount(next))
    setJustAdded(true)
  }

  return (
    <div className="min-h-full">
      <PageHeader
        title="Product Details"
        subtitle={product.categoryTitle}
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

      <main className="mx-auto max-w-4xl space-y-6 px-4 py-5 sm:px-6 sm:py-7">
        {/* Large Product Visual */}
        <div className="relative">
          <ProductVisual
            image={product.image}
            alt={product.name}
            type={product.visualType}
            className="h-56 w-full rounded-3xl sm:h-64"
          />
          <Badge
            variant="neutral"
            size="md"
            className="absolute top-4 left-4 bg-white/95 shadow-xs"
          >
            Demonstration Product
          </Badge>
        </div>

        {/* Product Info & Quantity Controls */}
        <Card className="space-y-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-primary">
              {product.categoryTitle}
            </p>
            <h1 className="text-xl font-extrabold text-navy">
              {product.name}
            </h1>
            {(product.date || product.location) && (
              <p className="text-xs font-semibold text-teal">
                {[product.date, product.location].filter(Boolean).join(' · ')}
              </p>
            )}
            <p className="text-sm leading-relaxed text-secondary">
              {product.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-y border-[#EDF2F7] py-3">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-extrabold text-navy tabular-nums">
                {typeof product.price === 'number'
                  ? `$${product.price.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}`
                  : 'Demo Listing'}
              </span>
              {typeof product.originalPrice === 'number' && (
                <span className="text-sm text-secondary line-through tabular-nums">
                  ${product.originalPrice.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              )}
            </div>
            <Badge variant="teal" size="md" dot>
              {product.availability}
            </Badge>
          </div>

          {/* Quantity Selector + Add to Cart */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="inline-flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-white px-2 py-1.5 sm:w-36">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-main hover:bg-surface-muted cursor-pointer"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="text-sm font-bold text-navy tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => q + 1)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-main hover:bg-surface-muted cursor-pointer"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <Button
              variant="primary"
              size="lg"
              fullWidth
              leftIcon={<ShoppingCart className="h-4 w-4" />}
              onClick={handleAdd}
            >
              Add to Cart
            </Button>
          </div>

          {justAdded && (
            <div className="flex items-center justify-between gap-2 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-3.5 py-2.5 text-xs font-medium text-[#0F766E]">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                Added {quantity} to your shopping cart.
              </span>
              <button
                type="button"
                onClick={() => navigate('/store/cart')}
                className="font-bold underline cursor-pointer"
              >
                View Cart
              </button>
            </div>
          )}
        </Card>

        {/* Related Products */}
        <section className="space-y-3">
          <SectionHeader title="Related Products" />
          <div className="grid gap-3.5 sm:grid-cols-2">
            {relatedProducts.map((rel) => (
              <Card
                key={rel.id}
                hoverable
                padding="sm"
                onClick={() => {
                  setQuantity(1)
                  setJustAdded(false)
                  navigate(`/store/products/${rel.id}`)
                }}
                className="flex items-center gap-3.5"
              >
                <ProductVisual
                  image={rel.image}
                  alt={rel.name}
                  type={rel.visualType}
                  className="h-16 w-16 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-main">
                    {rel.name}
                  </p>
                  <p className="text-xs text-secondary">{rel.categoryTitle}</p>
                  <p className="mt-0.5 text-xs font-bold text-navy">
                    {typeof rel.price === 'number'
                      ? `$${rel.price.toFixed(2)}`
                      : 'Demo Listing'}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
