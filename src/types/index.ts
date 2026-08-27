// Core types for the Bakery POS SaaS

export interface Tenant {
  id: string
  name: string
  slug: string
  plan: 'starter' | 'professional' | 'enterprise'
  logoUrl?: string
  createdAt: string
}

export interface Branch {
  id: string
  tenantId: string
  name: string
  address: string
  phone?: string
  isActive: boolean
}

export interface User {
  id: string
  tenantId: string
  branchId?: string
  name: string
  email: string
  role: Role
  isActive: boolean
  createdAt: string
}

export type Role = 'owner' | 'manager' | 'cashier' | 'kitchen' | 'viewer'

export interface AuthState {
  user: User | null
  tenant: Tenant | null
  branch: Branch | null
  token: string | null
}

// Products & Categories
export interface Category {
  id: string
  tenantId: string
  name: string
  color: string
  icon?: string
  sortOrder: number
  isActive: boolean
}

export interface Product {
  id: string
  tenantId: string
  categoryId: string
  category?: Category
  name: string
  description?: string
  sku: string
  price: number
  costPrice: number
  unit: string
  imageUrl?: string
  isAvailable: boolean
  trackStock: boolean
  stockQty: number
  minStockQty: number
  taxRate: number
  barcode?: string
}

// Cart & Orders
export interface CartItem {
  product: Product
  quantity: number
  unitPrice: number
  discount: number      // percentage
  taxRate: number
  notes?: string
}

export interface Cart {
  items: CartItem[]
  customerId?: string
  customerName?: string
  discountAmount: number
  discountType: 'amount' | 'percentage'
  notes?: string
}

export interface CartTotals {
  subtotal: number
  discountAmount: number
  taxAmount: number
  total: number
  itemCount: number
}

export type PaymentMethod = 'cash' | 'card' | 'upi'

export interface Payment {
  method: PaymentMethod
  amount: number
  reference?: string
}

export interface Order {
  id: string
  orderNumber: string
  tenantId: string
  branchId: string
  cashierId: string
  cashierName: string
  customerId?: string
  customerName?: string
  items: OrderItem[]
  subtotal: number
  discountAmount: number
  taxAmount: number
  total: number
  payments: Payment[]
  status: 'pending' | 'completed' | 'refunded' | 'partial_refund'
  notes?: string
  createdAt: string
}

export interface OrderItem {
  id: string
  productId: string
  productName: string
  sku: string
  quantity: number
  unitPrice: number
  discount: number
  taxRate: number
  subtotal: number
  notes?: string
}

// Customers
export interface Customer {
  id: string
  tenantId: string
  name: string
  phone?: string
  email?: string
  address?: string
  loyaltyPoints: number
  totalSpent: number
  createdAt: string
}

// Inventory
export interface StockAdjustment {
  id: string
  productId: string
  productName: string
  type: 'in' | 'out' | 'waste' | 'adjustment'
  quantity: number
  reason: string
  notes?: string
  createdAt: string
  createdBy: string
}

// Suppliers & Purchases
export interface Supplier {
  id: string
  tenantId: string
  name: string
  contactName?: string
  phone?: string
  email?: string
  address?: string
  isActive: boolean
}

export interface Purchase {
  id: string
  tenantId: string
  supplierId: string
  supplierName: string
  items: PurchaseItem[]
  total: number
  status: 'pending' | 'received' | 'partial'
  invoiceNumber?: string
  createdAt: string
}

export interface PurchaseItem {
  productId: string
  productName: string
  quantity: number
  unitCost: number
  total: number
  expiryDate?: string
  batchNumber?: string
}

// Reports
export interface SalesReport {
  date: string
  totalOrders: number
  totalRevenue: number
  totalTax: number
  totalDiscount: number
  netRevenue: number
  paymentBreakdown: { method: PaymentMethod; amount: number }[]
}

export interface DashboardStats {
  todayRevenue: number
  todayOrders: number
  todayCustomers: number
  lowStockCount: number
  weekRevenue: number
  weekOrders: number
  revenueChange: number
  ordersChange: number
}
