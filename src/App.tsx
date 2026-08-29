import { useMemo, useState } from 'react';
import { Search, ShoppingCart, Plus, Minus, CreditCard, Wallet, Smartphone, CheckCircle2, Sparkles, Package, BadgePercent, UtensilsCrossed, Coffee, ShoppingBag, ChevronRight } from 'lucide-react';

type Product = {
  id: string;
  name: string;
  price: number;
  sku: string;
  stock: number;
  category: string;
  image: string;
};

const categories = ['All', 'Breads', 'Pastries', 'Cakes', 'Cookies', 'Breakfast'];

const products: Product[] = [
  { id: '1', name: 'Sourdough Loaf', price: 120, sku: 'BR-101', stock: 28, category: 'Breads', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80' },
  { id: '2', name: 'Chocolate Croissant', price: 90, sku: 'PS-205', stock: 34, category: 'Pastries', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80' },
  { id: '3', name: 'Vanilla Bean Cake', price: 420, sku: 'CK-315', stock: 12, category: 'Cakes', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80' },
  { id: '4', name: 'Butter Cookie', price: 160, sku: 'CK-420', stock: 41, category: 'Cookies', image: 'https://images.unsplash.com/photo-1499636136210-6d4ee915db4b?auto=format&fit=crop&w=900&q=80' },
  { id: '5', name: 'Bun & Jam', price: 135, sku: 'BR-220', stock: 20, category: 'Breakfast', image: 'https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?auto=format&fit=crop&w=900&q=80' },
  { id: '6', name: 'Custard Tart', price: 110, sku: 'PS-402', stock: 18, category: 'Pastries', image: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=900&q=80' },
];

type CartItem = Product & { qty: number };

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [payment, setPayment] = useState<'Cash' | 'Card' | 'UPI'>('Cash');
  const [customer, setCustomer] = useState('Walk-in Customer');
  const [checkoutDone, setCheckoutDone] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesQuery = product.name.toLowerCase().includes(query.toLowerCase()) || product.sku.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, query]);

  const addToCart = (product: Product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...current, { ...product, qty: 1 }];
    });
    setCheckoutDone(false);
  };

  const updateQty = (productId: string, change: number) => {
    setCart((current) =>
      current
        .map((item) => item.id === productId ? { ...item, qty: Math.max(0, item.qty + change) } : item)
        .filter((item) => item.qty > 0),
    );
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = subtotal * 0.05;
  const discount = subtotal > 500 ? 35 : 0;
  const total = subtotal + tax - discount;

  const completeSale = () => {
    if (!cart.length) return;
    setCheckoutDone(true);
    setCart([]);
  };

  return (
    <div className="min-h-screen bg-[#f7f0ff] p-4 md:p-6">
      <div className="mx-auto max-w-7xl">
        <header className="mb-5 flex items-center justify-between rounded-3xl bg-[#2a1032] px-5 py-4 text-white shadow-soft">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#f5d9f6]">Bakery POS</p>
            <h1 className="mt-1 text-2xl font-bold">Crumb & Co.</h1>
          </div>
          <div className="flex items-center gap-3 text-sm text-[#f5d9f6]">
            <div className="rounded-full bg-white/10 px-3 py-1.5">08:30 AM</div>
            <div className="rounded-full bg-[#f2cfe6] px-3 py-1.5 text-[#2a1032] font-semibold">Shift #12</div>
          </div>
        </header>

        <div className="grid gap-5 xl:grid-cols-[220px_1fr_390px]">
          <aside className="rounded-[28px] bg-white p-4 shadow-soft ring-1 ring-[#f0e4ff]">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#7a4d84]">Categories</p>
            <div className="space-y-2">
              {categories.map((category) => {
                const active = selectedCategory === category;
                const Icon = category === 'Breads' ? UtensilsCrossed : category === 'Pastries' ? Coffee : category === 'Cakes' ? Sparkles : category === 'Cookies' ? ShoppingBag : Package;
                return (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition ${active ? 'bg-[#2a1032] text-white' : 'bg-[#f7f2fb] text-[#3b1f46]'}`}
                  >
                    <span className="flex items-center gap-3">
                      <span className={`rounded-xl p-2 ${active ? 'bg-white/10' : 'bg-[#f1e5ff]'}`}><Icon size={16} /></span>
                      {category}
                    </span>
                    <ChevronRight size={15} />
                  </button>
                );
              })}
            </div>
          </aside>

          <main className="rounded-[28px] bg-white p-4 shadow-soft ring-1 ring-[#f0e4ff]">
            <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-3 rounded-2xl bg-[#f8f2fb] px-3 py-2.5 text-[#5a3b63] ring-1 ring-[#edd8ff] md:w-[420px]">
                <Search size={18} />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products or SKU"
                  className="w-full border-none bg-transparent text-sm outline-none placeholder:text-[#7f678f]"
                />
              </div>
              <div className="flex items-center gap-2 text-xs text-[#6d5674]">
                <BadgePercent size={14} />
                <span>Today offers active</span>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.length ? filteredProducts.map((product) => (
                <div key={product.id} className="overflow-hidden rounded-[24px] border border-[#f0e4ff] bg-[#fffafc] p-3 transition hover:-translate-y-0.5 hover:shadow-soft">
                  <div className="relative mb-3 h-36 overflow-hidden rounded-2xl">
                    <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                    <span className="absolute left-2 top-2 rounded-full bg-[#2a1032] px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">{product.category}</span>
                  </div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-semibold text-[#2b1236]">{product.name}</h3>
                      <p className="text-xs text-[#7a6484]">SKU: {product.sku}</p>
                    </div>
                    <span className="rounded-full bg-[#f5e5ff] px-2 py-1 text-xs font-semibold text-[#6f2d97]">{product.stock} left</span>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#8b7b92]">Price</p>
                      <p className="text-2xl font-bold text-[#2a1032]">₹{product.price}</p>
                    </div>
                    <button
                      onClick={() => addToCart(product)}
                      className="inline-flex items-center gap-2 rounded-2xl bg-[#2a1032] px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#431a52]"
                    >
                      <Plus size={16} />
                      Add
                    </button>
                  </div>
                </div>
              )) : (
                <div className="col-span-full rounded-[24px] border border-dashed border-[#d9bfd7] bg-[#faf4ff] p-10 text-center text-[#704d76]">
                  No products found for this filter.
                </div>
              )}
            </div>
          </main>

          <aside className="rounded-[28px] bg-[#2a1032] p-4 text-white shadow-soft">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-[#e8cde9]">Cart</p>
                <h2 className="mt-1 text-2xl font-bold">Order</h2>
              </div>
              <div className="rounded-full bg-white/10 p-2.5"><ShoppingCart size={18} /></div>
            </div>

            <div className="mb-4 rounded-2xl bg-white/5 p-3">
              <label className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-[#e8cde9]">Customer</label>
              <input value={customer} onChange={(e) => setCustomer(e.target.value)} className="w-full rounded-xl border border-white/10 bg-transparent px-3 py-2 text-sm outline-none" />
            </div>

            <div className="space-y-3">
              {cart.length ? cart.map((item) => (
                <div key={item.id} className="rounded-2xl bg-white/5 p-3">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-xs text-[#f0d0ed]">₹{item.price} each</p>
                    </div>
                    <div className="text-sm font-semibold">₹{item.price * item.qty}</div>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center gap-2 rounded-xl bg-white/10 p-1">
                      <button onClick={() => updateQty(item.id, -1)} className="rounded-lg bg-white/10 p-1.5"><Minus size={14} /></button>
                      <span className="w-6 text-center text-sm">{item.qty}</span>
                      <button onClick={() => updateQty(item.id, 1)} className="rounded-lg bg-white/10 p-1.5"><Plus size={14} /></button>
                    </div>
                    <span className="text-xs text-[#f0d0ed]">{item.category}</span>
                  </div>
                </div>
              )) : (
                <div className="rounded-2xl border border-dashed border-[#7d587d] bg-white/5 p-6 text-center text-sm text-[#f2d9ec]">
                  No items in cart yet.
                </div>
              )}
            </div>

            <div className="mt-5 rounded-2xl bg-white/5 p-3">
              <div className="mb-3 flex items-center gap-2 text-sm font-medium text-[#f0d0ed]">
                <Wallet size={16} />
                Payment method
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(['Cash', 'Card', 'UPI'] as const).map((method) => (
                  <button
                    key={method}
                    onClick={() => setPayment(method)}
                    className={`rounded-xl border px-2 py-2 text-xs font-medium transition ${payment === method ? 'border-[#f5d9f6] bg-[#f5d9f6] text-[#2a1032]' : 'border-white/10 text-[#f7e4f2] bg-transparent'}`}
                  >
                    {method === 'Cash' ? <Wallet size={14} className="mx-auto mb-1" /> : method === 'Card' ? <CreditCard size={14} className="mx-auto mb-1" /> : <Smartphone size={14} className="mx-auto mb-1" />}
                    {method}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 space-y-2 text-sm text-[#f3d9ee]">
              <div className="flex items-center justify-between"><span>Subtotal</span><span>₹{subtotal}</span></div>
              <div className="flex items-center justify-between"><span>Tax</span><span>₹{tax.toFixed(2)}</span></div>
              <div className="flex items-center justify-between"><span>Discount</span><span>-₹{discount}</span></div>
              <div className="mt-3 border-t border-white/10 pt-3 text-lg font-bold text-white flex items-center justify-between"><span>Total</span><span>₹{total.toFixed(2)}</span></div>
            </div>

            <button
              onClick={completeSale}
              disabled={!cart.length}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#f4c7d8] px-4 py-3 text-base font-bold text-[#2a1032] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {checkoutDone ? <CheckCircle2 size={18} /> : <ShoppingCart size={18} />}
              {checkoutDone ? 'Invoice Ready' : 'Complete Sale'}
            </button>

            {checkoutDone && (
              <div className="mt-4 rounded-2xl bg-[#f3dce9] p-3 text-sm text-[#2a1032]">
                <p className="font-bold">Invoice: #1002</p>
                <p>{customer} • {payment} payment</p>
                <p className="mt-1 font-semibold">Total: ₹{total.toFixed(2)}</p>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}

export default App;
