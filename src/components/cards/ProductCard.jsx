import { ShoppingCart, Star } from 'lucide-react'
import { Badge } from '../common/Badge'
import { Button } from '../common/Button'
import { Card } from '../common/Card'
import { cn } from '../../utils/cn'

/**
 * Displays a Trigenics Store product or equipment item.
 */
export function ProductCard({ product, onAddToCart, onSelect, className }) {
  const { name, subtitle, price, inStock = true, category, rating } = product

  return (
    <Card
      hoverable
      padding="sm"
      onClick={() => onSelect?.(product)}
      className={cn('flex flex-col justify-between gap-3.5', className)}
    >
      <div>
        <div className="relative mb-3 flex h-32 items-center justify-center rounded-xl bg-gradient-soft border border-[#E2EEF9]">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-primary text-white shadow-card">
            <span className="text-[11px] font-extrabold tracking-wider">
              TRIGENICS
            </span>
          </div>
          {category && (
            <Badge
              variant="neutral"
              size="sm"
              className="absolute top-2.5 left-2.5 bg-white/90"
            >
              {category}
            </Badge>
          )}
          {rating && (
            <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-2 py-0.5 text-[11px] font-semibold text-main shadow-xs">
              <Star className="h-3 w-3 fill-[#F59E0B] text-[#F59E0B]" />
              {rating}
            </span>
          )}
        </div>

        <h3 className="text-sm font-bold text-main sm:text-base">{name}</h3>
        {subtitle && (
          <p className="mt-0.5 text-xs text-secondary line-clamp-2">
            {subtitle}
          </p>
        )}
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-lg font-extrabold text-navy tabular-nums">
            ${Number(price).toFixed(2)}
          </span>
          <Badge variant={inStock ? 'success' : 'warning'} size="sm" dot>
            {inStock ? 'In Stock' : 'Backorder'}
          </Badge>
        </div>

        <Button
          variant="primary"
          size="sm"
          fullWidth
          leftIcon={<ShoppingCart className="h-3.5 w-3.5" />}
          onClick={(e) => {
            e.stopPropagation()
            onAddToCart?.(product)
          }}
        >
          Add to Cart
        </Button>
      </div>
    </Card>
  )
}
