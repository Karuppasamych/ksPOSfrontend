import { create } from 'zustand'
import type { Cart, CartItem, CartTotals, Product } from '@/types'

interface CartStore {
  cart: Cart
  addItem: (product: Product, quantity?: number) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  updateItemDiscount: (productId: string, discount: number) => void
  updateItemNotes: (productId: string, notes: string) => void
  setCustomer: (id: string, name: string) => void
  clearCustomer: () => void
  setCartDiscount: (amount: number, type: 'amount' | 'percentage') => void
  setCartNotes: (notes: string) => void
  clearCart: () => void
  getTotals: () => CartTotals
}

const emptyCart: Cart = {
  items: [],
  discountAmount: 0,
  discountType: 'amount',
}

export const useCartStore = create<CartStore>((set, get) => ({
  cart: emptyCart,

  addItem: (product, quantity = 1) => {
    set((state) => {
      const existing = state.cart.items.find(
        (i) => i.product.id === product.id
      )
      if (existing) {
        return {
          cart: {
            ...state.cart,
            items: state.cart.items.map((i) =>
              i.product.id === product.id
                ? { ...i, quantity: i.quantity + quantity }
                : i
            ),
          },
        }
      }
      const newItem: CartItem = {
        product,
        quantity,
        unitPrice: product.price,
        discount: 0,
        taxRate: product.taxRate,
      }
      return {
        cart: { ...state.cart, items: [...state.cart.items, newItem] },
      }
    })
  },

  removeItem: (productId) =>
    set((state) => ({
      cart: {
        ...state.cart,
        items: state.cart.items.filter((i) => i.product.id !== productId),
      },
    })),

  updateQuantity: (productId, quantity) =>
    set((state) => ({
      cart: {
        ...state.cart,
        items:
          quantity <= 0
            ? state.cart.items.filter((i) => i.product.id !== productId)
            : state.cart.items.map((i) =>
                i.product.id === productId ? { ...i, quantity } : i
              ),
      },
    })),

  updateItemDiscount: (productId, discount) =>
    set((state) => ({
      cart: {
        ...state.cart,
        items: state.cart.items.map((i) =>
          i.product.id === productId ? { ...i, discount } : i
        ),
      },
    })),

  updateItemNotes: (productId, notes) =>
    set((state) => ({
      cart: {
        ...state.cart,
        items: state.cart.items.map((i) =>
          i.product.id === productId ? { ...i, notes } : i
        ),
      },
    })),

  setCustomer: (id, name) =>
    set((state) => ({
      cart: { ...state.cart, customerId: id, customerName: name },
    })),

  clearCustomer: () =>
    set((state) => ({
      cart: { ...state.cart, customerId: undefined, customerName: undefined },
    })),

  setCartDiscount: (amount, type) =>
    set((state) => ({
      cart: { ...state.cart, discountAmount: amount, discountType: type },
    })),

  setCartNotes: (notes) =>
    set((state) => ({ cart: { ...state.cart, notes } })),

  clearCart: () => set({ cart: emptyCart }),

  getTotals: (): CartTotals => {
    const { cart } = get()
    const subtotal = cart.items.reduce((sum, item) => {
      const itemSubtotal = item.unitPrice * item.quantity
      const itemDiscount = (itemSubtotal * item.discount) / 100
      return sum + itemSubtotal - itemDiscount
    }, 0)

    let discountAmount = 0
    if (cart.discountType === 'amount') {
      discountAmount = cart.discountAmount
    } else {
      discountAmount = (subtotal * cart.discountAmount) / 100
    }

    const discountedSubtotal = Math.max(0, subtotal - discountAmount)

    const taxAmount = cart.items.reduce((sum, item) => {
      const itemSubtotal = item.unitPrice * item.quantity
      const itemDiscount = (itemSubtotal * item.discount) / 100
      const itemNet = itemSubtotal - itemDiscount
      const itemTaxShare = itemNet / (subtotal || 1)
      return sum + discountedSubtotal * itemTaxShare * (item.taxRate / 100)
    }, 0)

    const total = discountedSubtotal + taxAmount

    return {
      subtotal,
      discountAmount,
      taxAmount,
      total,
      itemCount: cart.items.reduce((sum, i) => sum + i.quantity, 0),
    }
  },
}))
