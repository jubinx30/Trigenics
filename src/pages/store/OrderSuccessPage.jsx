import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { PageHeader } from '../../components/layout/PageHeader'
import { getLastDemoOrder } from '../../utils/cartStorage'

/**
 * Confirmation screen displayed after placing a simulated demonstration order.
 */
export function OrderSuccessPage() {
  const navigate = useNavigate()
  const order = useMemo(() => getLastDemoOrder(), [])

  return (
    <div className="min-h-full">
      <PageHeader title="Order Confirmation" />

      <main className="mx-auto max-w-lg px-4 py-8 sm:px-6">
        <Card padding="lg" className="text-center space-y-6">
          {/* Animated Success Check */}
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 230, damping: 18 }}
            className="relative mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#E6F8F7]"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-teal text-white shadow-card">
              <Check className="h-9 w-9" strokeWidth={3} />
            </div>
            <span className="absolute -top-1 -right-2 h-3 w-3 rounded-full bg-primary" />
            <span className="absolute bottom-1 -left-2 h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
            <span className="absolute -bottom-2 right-4 h-2 w-2 rounded-full bg-navy" />
          </motion.div>

          <div className="space-y-2">
            <Badge variant="neutral" size="sm">
              Simulated Demo Order
            </Badge>
            <h1 className="text-2xl font-extrabold tracking-tight text-navy">
              Order Successful!
            </h1>
            <p className="text-xs leading-relaxed text-secondary sm:text-sm">
              Thank you for testing the Trigenics® Store checkout. No payment
              was charged.
            </p>
          </div>

          {order && (
            <Card variant="tinted" className="space-y-3 text-left">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-secondary">
                  Order Reference
                </span>
                <span className="font-bold text-navy">
                  {order.referencePlaceholder}
                </span>
              </div>

              <div className="space-y-1.5 border-t border-[#D4E9FA] pt-2.5 text-xs">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="truncate text-main">
                      {item.name} × {item.quantity}
                    </span>
                    <span className="font-semibold text-navy tabular-nums">
                      {typeof item.price === 'number'
                        ? `$${(item.price * item.quantity).toFixed(2)}`
                        : 'Demo'}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-[#D4E9FA] pt-2.5 text-sm font-extrabold text-navy">
                <span>Total (Simulated)</span>
                <span className="tabular-nums">${order.total.toFixed(2)}</span>
              </div>
            </Card>
          )}

          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={() => navigate('/store', { replace: true })}
          >
            Continue Shopping
          </Button>
        </Card>
      </main>
    </div>
  )
}
