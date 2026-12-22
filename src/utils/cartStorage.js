const CART_KEY = 'trigenics_store_cart'
const FAVORITE_PRODUCTS_KEY = 'trigenics_store_favorites'
const LAST_ORDER_KEY = 'trigenics_store_last_order'

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function getCartItems() {
  return readJson(CART_KEY, [])
}

export function saveCartItems(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items))
  return items
}

export function getCartCount(items = getCartItems()) {
  return items.reduce((sum, item) => sum + (item.quantity || 1), 0)
}

export function addToCart(product, quantity = 1) {
  const items = getCartItems()
  const idx = items.findIndex((i) => i.id === product.id)
  if (idx >= 0) {
    items[idx] = {
      ...items[idx],
      quantity: items[idx].quantity + quantity,
    }
  } else {
    items.push({
      id: product.id,
      name: product.name,
      categoryTitle: product.categoryTitle,
      price: product.price,
      visualType: product.visualType,
      image: product.image || '',
      quantity,
    })
  }
  return saveCartItems(items)
}

export function updateCartItemQuantity(productId, quantity) {
  const items = getCartItems()
  if (quantity <= 0) {
    return saveCartItems(items.filter((i) => i.id !== productId))
  }
  return saveCartItems(
    items.map((i) => (i.id === productId ? { ...i, quantity } : i)),
  )
}

export function removeFromCart(productId) {
  const items = getCartItems()
  return saveCartItems(items.filter((i) => i.id !== productId))
}

export function clearCart() {
  localStorage.removeItem(CART_KEY)
  return []
}

export function getCartSubtotal(items = getCartItems()) {
  return items.reduce(
    (sum, item) => sum + (typeof item.price === 'number' ? item.price * item.quantity : 0),
    0,
  )
}

export function getFavoriteProductIds() {
  return new Set(readJson(FAVORITE_PRODUCTS_KEY, []))
}

export function toggleFavoriteProduct(productId) {
  const set = getFavoriteProductIds()
  if (set.has(productId)) {
    set.delete(productId)
  } else {
    set.add(productId)
  }
  localStorage.setItem(FAVORITE_PRODUCTS_KEY, JSON.stringify(Array.from(set)))
  return set
}

export function placeDemoOrder({ customer, shippingAddress, items }) {
  const subtotal = getCartSubtotal(items)
  const order = {
    referencePlaceholder: '[DEMO-ORDER-REFERENCE]',
    customer,
    shippingAddress,
    items,
    subtotal,
    total: subtotal,
    placedAt: new Date().toISOString(),
    isDemo: true,
  }
  localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order))
  clearCart()
  return order
}

export function getLastDemoOrder() {
  return readJson(LAST_ORDER_KEY, null)
}
