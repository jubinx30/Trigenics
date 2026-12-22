import { useMemo, useState } from 'react'
import { CreditCard, Mail, MapPin, Phone, ShieldCheck, User } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { Input } from '../../components/common/Input'
import { PageHeader } from '../../components/layout/PageHeader'
import { ProductVisual } from '../../components/store/ProductVisual'
import { useAuth } from '../../hooks/useAuth'
import {
  getCartItems,
  getCartSubtotal,
  placeDemoOrder,
} from '../../utils/cartStorage'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Simulated checkout screen with customer details, shipping address, and payment placeholder.
 */
export function CheckoutPage() {
  const navigate = useNavigate()
  const { user } = useAuth()

  const items = useMemo(() => getCartItems(), [])
  const subtotal = useMemo(() => getCartSubtotal(items), [items])

  const [customer, setCustomer] = useState({
    fullName: user?.profile?.fullName || user?.fullName || '',
    email: user?.email || '',
    phone: user?.phone || '',
  })

  const [shipping, setShipping] = useState({
    address: '',
    city: '',
    postalCode: '',
    country: user?.profile?.country || 'United States',
  })

  const [errors, setErrors] = useState({})

  if (items.length === 0) {
    return (
      <div className="min-h-full">
        <PageHeader title="Checkout" showBack />
        <main className="mx-auto max-w-3xl px-4 py-8">
          <Card className="py-8 text-center space-y-4">
            <p className="text-sm text-secondary">
              Your cart is empty. Add items before checking out.
            </p>
            <Button onClick={() => navigate('/store/products')}>
              Browse Store
            </Button>
          </Card>
        </main>
      </div>
    )
  }

  const validate = () => {
    const next = {}
    if (!customer.fullName.trim()) next.fullName = 'Full name is required.'
    if (!EMAIL_REGEX.test(customer.email.trim())) {
      next.email = 'Valid email is required.'
    }
    if (!shipping.address.trim()) next.address = 'Street address is required.'
    if (!shipping.city.trim()) next.city = 'City is required.'
    if (!shipping.postalCode.trim()) {
      next.postalCode = 'Postal code is required.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handlePlaceOrder = (e) => {
    e.preventDefault()
    if (!validate()) return

    placeDemoOrder({
      customer,
      shippingAddress: shipping,
      items,
    })
    navigate('/store/order-success', { replace: true })
  }

  return (
    <div className="min-h-full">
      <PageHeader
        title="Checkout"
        subtitle="Simulated demonstration checkout"
        showBack
      />

      <main className="mx-auto max-w-3xl space-y-5 px-4 py-5 sm:px-6 sm:py-7">
        <form onSubmit={handlePlaceOrder} noValidate className="space-y-5">
          {/* Customer Details */}
          <Card className="space-y-4">
            <h2 className="text-sm font-bold text-navy">Customer Details</h2>
            <div className="grid gap-3.5">
              <Input
                label="Full Name"
                value={customer.fullName}
                onChange={(e) => {
                  setCustomer((p) => ({ ...p, fullName: e.target.value }))
                  setErrors((p) => ({ ...p, fullName: '' }))
                }}
                placeholder="Dr. Alex Morgan"
                leftIcon={<User className="h-4 w-4" />}
                error={errors.fullName}
              />
              <Input
                label="Email Address"
                type="email"
                value={customer.email}
                onChange={(e) => {
                  setCustomer((p) => ({ ...p, email: e.target.value }))
                  setErrors((p) => ({ ...p, email: '' }))
                }}
                placeholder="alex@clinic.org"
                leftIcon={<Mail className="h-4 w-4" />}
                error={errors.email}
              />
            </div>
            <Input
              label="Phone Number (Optional)"
              type="tel"
              value={customer.phone}
              onChange={(e) =>
                setCustomer((p) => ({ ...p, phone: e.target.value }))
              }
              placeholder="+1 (555) 234-5678"
              leftIcon={<Phone className="h-4 w-4" />}
            />
          </Card>

          {/* Shipping Address */}
          <Card className="space-y-4">
            <div className="flex items-center gap-2 text-navy">
              <MapPin className="h-4.5 w-4.5 text-primary" />
              <h2 className="text-sm font-bold">Shipping Address</h2>
            </div>

            <Input
              label="Street Address"
              value={shipping.address}
              onChange={(e) => {
                setShipping((p) => ({ ...p, address: e.target.value }))
                setErrors((p) => ({ ...p, address: '' }))
              }}
              placeholder="123 Wellness Way"
              error={errors.address}
            />

            <div className="grid gap-3.5">
              <Input
                label="City"
                value={shipping.city}
                onChange={(e) => {
                  setShipping((p) => ({ ...p, city: e.target.value }))
                  setErrors((p) => ({ ...p, city: '' }))
                }}
                placeholder="San Francisco"
                error={errors.city}
              />
              <Input
                label="Postal Code"
                value={shipping.postalCode}
                onChange={(e) => {
                  setShipping((p) => ({ ...p, postalCode: e.target.value }))
                  setErrors((p) => ({ ...p, postalCode: '' }))
                }}
                placeholder="94107"
                error={errors.postalCode}
              />
              <Input
                label="Country"
                value={shipping.country}
                onChange={(e) =>
                  setShipping((p) => ({ ...p, country: e.target.value }))
                }
                placeholder="United States"
              />
            </div>
          </Card>

          {/* Payment Method Placeholder */}
          <Card variant="tinted" className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-navy">
                <CreditCard className="h-4.5 w-4.5 text-primary" />
                <h2 className="text-sm font-bold">Payment Method</h2>
              </div>
              <Badge variant="neutral" size="sm" className="bg-white">
                Placeholder
              </Badge>
            </div>
            <p className="text-xs text-navy/85">
              Demo simulation only — no payment gateway is connected and no
              money will be charged.
            </p>
          </Card>

          {/* Order Summary */}
          <Card className="space-y-4">
            <h2 className="text-sm font-bold text-navy">Order Summary</h2>
            <div className="space-y-2.5">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 text-xs sm:text-sm"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <ProductVisual
                      image={item.image}
                      alt={item.name}
                      type={item.visualType}
                      className="h-10 w-10 shrink-0"
                    />
                    <span className="truncate font-medium text-main">
                      {item.name} × {item.quantity}
                    </span>
                  </div>
                  <span className="shrink-0 font-bold text-navy tabular-nums">
                    {typeof item.price === 'number'
                      ? `$${(item.price * item.quantity).toFixed(2)}`
                      : 'Demo'}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-[#EDF2F7] pt-3 text-base font-extrabold text-navy">
              <span>Total</span>
              <span className="tabular-nums">${subtotal.toFixed(2)}</span>
            </div>

            <div className="flex items-center gap-1.5 text-[11px] text-secondary">
              <ShieldCheck className="h-3.5 w-3.5 text-teal shrink-0" />
              <span>Simulated order submission for demonstration purposes.</span>
            </div>

            <Button type="submit" variant="primary" size="lg" fullWidth>
              Place Order
            </Button>
          </Card>
        </form>
      </main>
    </div>
  )
}
