import { useState } from 'react'
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { PageHeader } from '../../components/layout/PageHeader'
import { ProductVisual } from '../../components/store/ProductVisual'
import {
  clearCart,
  getCartItems,
  getCartSubtotal,
  removeFromCart,
  updateCartItemQuantity,
} from '../../utils/cartStorage'

/**
 * Shopping cart screen with quantity adjustment, removal, and subtotal calculation.
 */
export function ShoppingCartPage() {
  const navigate = useNavigate()
  const [items, setItems] = useState(() => getCartItems())

  const subtotal = getCartSubtotal(items)

  const handleQuantityChange = (productId, nextQty) => {
    setItems(updateCartItemQuantity(productId, nextQty))
  }

  const handleRemove = (productId) => {
    setItems(removeFromCart(productId))
  }

  return (
    <div className="min-h-full">
      <PageHeader
        title="Shopping Cart"
        subtitle={`${items.length} line item${items.length === 1 ? '' : 's'}`}
        showBack
        rightAction={
          items.length > 0 && (
            <button
              type="button"
              aria-label="Clear cart"
              onClick={() => setItems(clearCart())}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-secondary hover:bg-surface-muted hover:text-[#DC2626] cursor-pointer"
            >
              <Trash2 className="h-4.5 w-4.5" />
            </button>
          )
        }
      />

      <main className="mx-auto max-w-3xl space-y-5 px-4 py-5 sm:px-6 sm:py-7">
        {items.length > 0 ? (
          <>
            <div className="space-y-3">
              {items.map((item) => (
                <Card key={item.id} padding="sm" className="flex items-center gap-3.5">
                  <ProductVisual
                    image={item.image}
                    alt={item.name}
                    type={item.visualType}
                    className="h-20 w-20 shrink-0"
                  />

                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h2 className="truncate text-sm font-bold text-main sm:text-base">
                          {item.name}
                        </h2>
                        <p className="text-xs font-bold text-navy tabular-nums">
                          {typeof item.price === 'number'
                            ? `$${item.price.toFixed(2)}`
                            : 'Demo Listing'}
                        </p>
                      </div>

                      <button
                        type="button"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => handleRemove(item.id)}
                        className="rounded-lg p-1.5 text-secondary hover:bg-surface-muted hover:text-[#DC2626] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-app-bg px-1.5 py-1">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() =>
                          handleQuantityChange(item.id, item.quantity - 1)
                        }
                        className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-white text-main shadow-xs cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-6 text-center text-xs font-bold text-navy tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() =>
                          handleQuantityChange(item.id, item.quantity + 1)
                        }
                        className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-white text-main shadow-xs cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Totals Summary */}
            <Card className="space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between text-secondary">
                  <span>Subtotal</span>
                  <span className="font-semibold text-main tabular-nums">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-secondary">
                  <span>Shipping (Demo)</span>
                  <span className="font-medium text-teal">Calculated at checkout</span>
                </div>
                <div className="flex items-center justify-between border-t border-[#EDF2F7] pt-3 text-base font-extrabold text-navy">
                  <span>Total</span>
                  <span className="tabular-nums">${subtotal.toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-2.5">
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={() => navigate('/store/checkout')}
                >
                  Proceed to Checkout
                </Button>
                <Button
                  variant="outline"
                  size="md"
                  fullWidth
                  onClick={() => navigate('/store/products')}
                >
                  Continue Shopping
                </Button>
              </div>
            </Card>
          </>
        ) : (
          <Card className="py-12 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-light-blue text-primary">
              <ShoppingBag className="h-7 w-7" />
            </div>
            <div className="space-y-1">
              <h2 className="text-base font-bold text-main">
                Your Cart is Empty
              </h2>
              <p className="text-xs text-secondary sm:text-sm">
                Explore our demonstration store catalogue to add items to your
                cart.
              </p>
            </div>
            <Button
              variant="primary"
              size="md"
              onClick={() => navigate('/store/products')}
            >
              Continue Shopping
            </Button>
          </Card>
        )}
      </main>
    </div>
  )
}
