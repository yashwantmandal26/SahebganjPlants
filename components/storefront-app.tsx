'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronRight, Flower2, PhoneCall, Search, ShoppingCart, Sparkles, UserRound, IndianRupee, MessageCircle, Minus, Plus, X } from 'lucide-react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';

import { categoryHighlights, demoPlants, navigationCategories } from '@/lib/demo-data';
import { db, isFirebaseConfigured } from '@/lib/firebase';
import type { PlantCategory, PlantProduct } from '@/lib/types';
import { useCart } from '@/components/cart-context';

const heroImage = 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80';

export function StorefrontApp() {
  const [plants, setPlants] = useState<PlantProduct[]>(demoPlants);
  const [selectedCategory, setSelectedCategory] = useState<'All' | PlantCategory>('All');
  const [searchText, setSearchText] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const { cart, subtotal, itemCount, addToCart, incrementItem, decrementItem, removeItem, clearCart } = useCart();

  useEffect(() => {
    if (!isFirebaseConfigured() || !db) {
      setPlants(demoPlants);
      return;
    }

    const plantsQuery = query(collection(db, 'plants'), orderBy('name', 'asc'));
    const unsubscribe = onSnapshot(plantsQuery, (snapshot) => {
      const livePlants = snapshot.docs.map((document) => ({
        id: document.id,
        name: document.data().name ?? 'Untitled plant',
        price: Number(document.data().price ?? 0),
        category: (document.data().category ?? 'Indoor plants') as PlantCategory,
        imageUrl: document.data().imageUrl ?? heroImage,
        description: document.data().description ?? '',
      }));

      setPlants(livePlants.length > 0 ? livePlants : demoPlants);
    });

    return unsubscribe;
  }, []);

  const deliveryCharge = subtotal > 0 && subtotal < 150 ? 30 : 0;
  const total = subtotal + deliveryCharge;
  const filteredPlants = plants.filter((plant) => {
    const matchesCategory = selectedCategory === 'All' || plant.category === selectedCategory;
    const matchesSearch = plant.name.toLowerCase().includes(searchText.toLowerCase()) || plant.category.toLowerCase().includes(searchText.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const focusSearch = () => {
    setSearchOpen(true);
    scrollToProducts();
    window.setTimeout(() => searchRef.current?.focus(), 50);
  };

  const handleCheckout = () => {
    const customerName = (document.getElementById('customer-name') as HTMLInputElement | null)?.value.trim() ?? '';
    const customerAddress = (document.getElementById('customer-address') as HTMLTextAreaElement | null)?.value.trim() ?? '';

    if (!customerName || !customerAddress || cart.length === 0) {
      return;
    }

    const orderLines = cart.map((item) => `• ${item.name} x${item.quantity} = ₹${item.price * item.quantity}`);
    const orderMessage = [
      '🌿 *SahebjanjPlants Order*',
      '',
      `👤 Name: ${customerName}`,
      `🏠 Address: ${customerAddress}`,
      '',
      '🛒 Items:',
      ...orderLines,
      '',
      `🧾 Subtotal: ₹${subtotal}`,
      `🚚 Delivery: ₹${deliveryCharge}`,
      `💰 Total: ₹${total}`,
      '',
      '💵 Payment: Cash on Delivery',
      '📍 Delivery area: Sahibganj only',
    ].join('\n');

    window.open('https://wa.me/91XXXXXXXXXX?text=' + encodeURIComponent(orderMessage), '_blank');
  };

  return (
    <main className="min-h-screen bg-white text-slate-950">
      <div className="sticky top-0 z-50 border-b border-white/10 bg-gradient-to-r from-forest-950 via-forest-900 to-forest-800 px-3 py-2 text-center text-[11px] font-medium leading-5 text-white shadow-[0_10px_30px_rgba(26,54,20,0.22)] sm:px-4 sm:text-sm">
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_0_6px_rgba(167,243,208,0.14)]" />
          🌱 Secure Packaging | Fast Delivery | Sahibganj&apos;s Favorite Plant Nursery
        </span>
      </div>

      <header className="sticky top-10 z-40 border-b border-black/5 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:gap-3 sm:px-6 sm:py-4 lg:px-8">
          <div className="hidden items-center gap-2 rounded-full border border-black/5 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm md:flex">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-forest-900 text-white shadow-[0_10px_20px_rgba(26,54,20,0.18)]">
              <PhoneCall className="h-4 w-4" />
            </span>
            <span className="font-medium">+91 XXXXX XXXXX</span>
          </div>

          <button type="button" onClick={scrollToProducts} className="display-font flex items-center gap-2 text-lg font-semibold tracking-tight text-forest-900 md:mx-auto md:gap-3 md:text-2xl">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-forest-900 text-white shadow-[0_14px_30px_rgba(26,54,20,0.22)] sm:h-11 sm:w-11">
              <Flower2 className="h-5 w-5 sm:h-6 sm:w-6" />
            </span>
            <span>SahebjanjPlants</span>
          </button>

          <div className="flex items-center gap-2 sm:gap-3">
            <button type="button" onClick={focusSearch} className="grid h-9 w-9 place-items-center rounded-full border border-black/10 bg-white text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-forest-900 hover:text-forest-900 sm:h-10 sm:w-10" aria-label="Search plants">
              <Search className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
            <a href="/admin" className="grid h-9 w-9 place-items-center rounded-full border border-black/10 bg-white text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-forest-900 hover:text-forest-900 sm:h-10 sm:w-10" aria-label="Admin login">
              <UserRound className="h-4 w-4 sm:h-5 sm:w-5" />
            </a>
            <button type="button" onClick={() => setCartOpen(true)} className="relative grid h-9 w-9 place-items-center rounded-full border border-black/10 bg-white text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-forest-900 hover:text-forest-900 sm:h-10 sm:w-10" aria-label="Open cart">
              <ShoppingCart className="h-4 w-4 sm:h-5 sm:w-5" />
              {itemCount > 0 ? <span className="absolute -right-1 -top-1 rounded-full bg-forest-900 px-1.5 py-0.5 text-[10px] font-semibold text-white">{itemCount}</span> : null}
            </button>
          </div>
        </div>
      </header>

      <nav className="border-b border-black/5 bg-white/95">
        <div className="mx-auto max-w-7xl overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex min-w-max items-center gap-2 text-sm font-medium text-slate-700">
            {navigationCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  scrollToProducts();
                }}
                className={`rounded-full px-4 py-2 transition ${selectedCategory === category ? 'bg-forest-900 text-white' : 'bg-forest-900/5 text-slate-800 hover:bg-forest-900/10'}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <section className="mx-auto max-w-7xl px-4 pb-2 pt-6 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-[1.75rem] border border-white/60 bg-white p-4 shadow-[0_18px_45px_rgba(17,17,17,0.08)] ring-1 ring-black/5 sm:p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-forest-900">Tagline</p>
            <p className="mt-3 text-base font-semibold leading-7 text-slate-950 sm:text-lg">Sahibganj&apos;s Most Affordable &amp; Premium Plant Nursery.</p>
          </div>
          <div className="rounded-[1.75rem] border border-white/60 bg-gradient-to-br from-white to-forest-900/5 p-4 shadow-[0_18px_45px_rgba(17,17,17,0.08)] ring-1 ring-black/5 sm:p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-forest-900">Address</p>
            <p className="mt-3 text-sm leading-7 text-slate-800 sm:text-base">Rashul Pur Dahala, Ward Number 5, Sahibganj, Jharkhand 816109.</p>
          </div>
          <div className="rounded-[1.75rem] border border-white/60 bg-gradient-to-br from-white to-amber-50 p-4 shadow-[0_18px_45px_rgba(17,17,17,0.08)] ring-1 ring-black/5 sm:p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-forest-900">Delivery</p>
            <p className="mt-3 text-sm leading-7 text-slate-800 sm:text-base">₹30 below ₹150, free delivery above that for Sahibganj orders.</p>
          </div>
          <div className="rounded-[1.75rem] border border-white/60 bg-gradient-to-br from-white to-emerald-50 p-4 shadow-[0_18px_45px_rgba(17,17,17,0.08)] ring-1 ring-black/5 sm:p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-forest-900">Cash on Delivery</p>
            <p className="mt-3 text-sm leading-7 text-slate-800 sm:text-base">No online payment gateway. Checkout continues through WhatsApp.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 pb-4 sm:gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-forest-900">Highlights</p>
            <h2 className="mt-2 text-xl font-semibold text-slate-950 sm:text-3xl">Curated categories for a premium plant-shopping feel</h2>
          </div>
          <button type="button" onClick={scrollToProducts} className="hidden items-center gap-2 rounded-full border border-forest-900/15 px-4 py-2 text-sm font-medium text-forest-900 transition hover:bg-forest-900 hover:text-white sm:flex">
            Explore plants
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0 sm:gap-4">
          {categoryHighlights.map((item) => (
            <button key={item.label} type="button" onClick={() => setSelectedCategory(item.category)} className="group flex min-w-[96px] flex-col items-center gap-2 rounded-[1.5rem] px-1 py-1 text-center transition hover:-translate-y-1 sm:min-w-[112px] sm:gap-3 sm:rounded-[1.75rem]">
              <span className="grid h-20 w-20 place-items-center overflow-hidden rounded-full border-4 border-white shadow-[0_12px_30px_rgba(17,17,17,0.12)] ring-1 ring-black/10 sm:h-24 sm:w-24">
                <img src={item.imageUrl} alt={item.label} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
              </span>
              <span className="text-xs font-medium text-slate-800 transition group-hover:text-forest-900 sm:text-sm">{item.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 rounded-[2.5rem] border border-white/70 bg-gradient-to-br from-cream via-white to-forest-900/5 p-3 shadow-[0_25px_80px_rgba(17,17,17,0.10)] lg:grid-cols-[1.35fr_0.65fr] lg:gap-5 lg:p-5">
          <div className="relative min-h-[340px] overflow-hidden rounded-[2rem] bg-slate-200 sm:min-h-[520px]">
            <img src={heroImage} alt="Elegant home interior with green plants" loading="eager" fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.72),transparent_28%),linear-gradient(90deg,rgba(255,255,255,0.52),rgba(255,255,255,0.1))]" />
            <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white/88 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-forest-900 shadow-sm backdrop-blur sm:left-5 sm:top-5 sm:px-4 sm:text-xs sm:tracking-[0.3em]">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Fresh arrivals
            </div>
            <div className="absolute bottom-4 left-4 right-4 max-w-lg rounded-[1.5rem] border border-white/45 bg-white/78 p-4 shadow-[0_24px_70px_rgba(17,17,17,0.14)] backdrop-blur-xl sm:bottom-5 sm:left-5 sm:right-auto sm:rounded-[2rem] sm:p-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-forest-900 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-white sm:text-[11px] sm:tracking-[0.28em]">
                Premium nursery
              </div>
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.3em] text-forest-900 sm:mt-4 sm:text-sm sm:tracking-[0.35em]">Bring nature home</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:mt-4 sm:text-5xl">Bring nature home</h1>
              <p className="mt-3 max-w-md text-sm leading-6 text-slate-700 sm:mt-4 sm:text-base sm:leading-7">Beautiful indoor, outdoor, fruit, and flowering plants for everyday homes in Sahibganj.</p>
              <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-6 sm:gap-3">
                <button type="button" onClick={scrollToProducts} className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-forest-900 sm:px-6">
                  Shop Now
                  <ChevronRight className="h-4 w-4" />
                </button>
                <span className="rounded-full border border-black/10 bg-white/80 px-3 py-3 text-xs font-medium text-slate-700 shadow-sm sm:px-4 sm:text-sm">
                  COD available
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-[2rem] bg-white p-4 shadow-sm sm:p-5">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-forest-900">Why customers choose us</p>
              <h2 className="mt-2 text-xl font-semibold text-slate-950 sm:text-2xl">Simple ordering, secure packaging, COD delivery</h2>
            </div>

            <div className="grid gap-3">
              {[
                'Farm-fresh selection curated for the Sahibganj climate.',
                'Fast mobile-first checkout with WhatsApp order confirmation.',
                'Responsive layout inspired by premium plant nursery storefronts.',
              ].map((point) => (
                <div key={point} className="flex items-start gap-3 rounded-2xl border border-black/5 bg-gradient-to-r from-forest-900/5 to-white p-3 text-sm text-slate-700 shadow-sm sm:p-4">
                  <span className="mt-0.5 grid h-8 w-8 place-items-center rounded-full bg-forest-900 text-white shadow-[0_8px_20px_rgba(26,54,20,0.18)] sm:h-9 sm:w-9">
                    <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </span>
                  <span className="pt-1 leading-6">{point}</span>
                </div>
              ))}
            </div>

            <button type="button" onClick={() => setCartOpen(true)} className="mt-auto inline-flex items-center justify-center gap-2 rounded-full border border-forest-900/15 bg-gradient-to-r from-forest-900 to-forest-800 px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_30px_rgba(26,54,20,0.18)] transition hover:-translate-y-0.5 hover:from-slate-950 hover:to-forest-900">
              View cart
              <ShoppingCart className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <section id="products" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 rounded-[2.25rem] border border-white/70 bg-white p-3 shadow-[0_24px_70px_rgba(17,17,17,0.10)] sm:p-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-forest-900">Catalog</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-950 sm:text-3xl">Affordable picks for home, balcony, and garden</h2>
            </div>
            <div className="flex w-full max-w-lg items-center gap-3 rounded-3xl border border-black/10 bg-gradient-to-r from-forest-900/5 via-white to-cream px-4 py-3 shadow-sm sm:rounded-full">
              <Search className="h-4 w-4 text-slate-500" />
              <input
                ref={searchRef}
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                placeholder={searchOpen ? 'Search plants or categories' : 'Tap the search icon to begin'}
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-forest-900 shadow-sm">{filteredPlants.length} items</span>
            </div>
          </div>

          <div className="flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
            {(['All', ...navigationCategories] as const).map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`whitespace-nowrap rounded-full px-3 py-2 text-xs font-medium transition sm:px-4 sm:text-sm ${selectedCategory === category ? 'bg-forest-900 text-white' : 'bg-forest-900/5 text-slate-700 hover:bg-forest-900/10'}`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filteredPlants.map((plant) => (
              <article key={plant.id} className="group overflow-hidden rounded-[2rem] border border-black/5 bg-white shadow-[0_16px_45px_rgba(17,17,17,0.08)] transition hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(17,17,17,0.12)]">
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <img src={plant.imageUrl} alt={plant.name} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold text-forest-900 backdrop-blur sm:text-xs">
                    {plant.category}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/35 to-transparent" />
                </div>
                <div className="space-y-4 p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-950 sm:text-xl">{plant.name}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{plant.description || 'Healthy plant delivered with secure packaging.'}</p>
                    </div>
                    <div className="flex items-center gap-1 rounded-full bg-forest-900/5 px-3 py-1 text-sm font-semibold text-forest-900 ring-1 ring-forest-900/10">
                      <IndianRupee className="h-4 w-4" />
                      {plant.price}
                    </div>
                  </div>

                  <button type="button" onClick={() => {
                    addToCart(plant);
                    setCartOpen(true);
                  }} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-slate-950 to-forest-900 px-5 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(26,54,20,0.18)] transition hover:-translate-y-0.5 hover:from-forest-900 hover:to-forest-800">
                    Add to cart
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-4 rounded-[2rem] border border-black/5 bg-white p-5 shadow-soft md:grid-cols-3">
          <div className="rounded-3xl bg-forest-900/5 p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-forest-900">Need help</p>
            <p className="mt-3 text-slate-700">Call or message us for plant recommendations and nursery availability.</p>
          </div>
          <div className="rounded-3xl bg-forest-900/5 p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-forest-900">Shipping rule</p>
            <p className="mt-3 text-slate-700">Orders below ₹150 get a ₹30 delivery charge. ₹150 and above ships free.</p>
          </div>
          <div className="rounded-3xl bg-forest-900/5 p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-forest-900">Cash on delivery</p>
            <p className="mt-3 text-slate-700">Checkout simply composes your order and opens WhatsApp with the final message.</p>
          </div>
        </div>
      </section>

      <button type="button" onClick={() => window.open('https://wa.me/91XXXXXXXXXX', '_blank')} className="fixed bottom-4 right-4 z-40 grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-[0_16px_40px_rgba(16,185,129,0.45)] transition hover:scale-105 sm:bottom-5 sm:right-5 sm:h-14 sm:w-14" aria-label="Chat on WhatsApp">
        <MessageCircle className="h-6 w-6 sm:h-7 sm:w-7" />
      </button>

      {cartOpen ? <div className="fixed inset-0 z-50 bg-black/35" onClick={() => setCartOpen(false)} /> : null}
      <aside className={`fixed right-0 top-0 z-[60] h-full w-full max-w-lg border-l border-black/5 bg-white shadow-2xl transition-transform duration-300 ${cartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-black/5 px-5 py-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-forest-900">Your cart</p>
              <h3 className="mt-1 text-2xl font-semibold text-slate-950">Cart & checkout</h3>
            </div>
            <button type="button" onClick={() => setCartOpen(false)} className="grid h-10 w-10 place-items-center rounded-full border border-black/10 text-slate-700">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-4">
            {cart.length === 0 ? (
              <div className="grid h-full place-items-center rounded-3xl border border-dashed border-black/10 p-8 text-center text-slate-600">
                Your cart is empty. Add a plant to start your order.
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-4 rounded-3xl border border-black/5 p-3">
                    <img src={item.imageUrl} alt={item.name} className="h-24 w-24 rounded-2xl object-cover" />
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="font-semibold text-slate-950">{item.name}</h4>
                          <p className="text-sm text-slate-600">₹{item.price}</p>
                        </div>
                        <button type="button" onClick={() => removeItem(item.id)} className="text-sm font-medium text-rose-600">Remove</button>
                      </div>
                      <div className="mt-3 flex items-center gap-3">
                        <button type="button" onClick={() => decrementItem(item.id)} className="grid h-9 w-9 place-items-center rounded-full border border-black/10">
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="min-w-6 text-center font-semibold">{item.quantity}</span>
                        <button type="button" onClick={() => incrementItem(item.id)} className="grid h-9 w-9 place-items-center rounded-full border border-black/10">
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <form className="mt-6 space-y-4 rounded-[1.75rem] border border-black/5 bg-forest-900/5 p-4">
              <div className="grid gap-3">
                <label className="space-y-2 text-sm font-medium text-slate-800">
                  Your name
                  <input id="customer-name" required placeholder="Enter your name" className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 outline-none focus:border-forest-900" />
                </label>
                <label className="space-y-2 text-sm font-medium text-slate-800">
                  Address
                  <textarea id="customer-address" required rows={4} placeholder="Enter full delivery address" className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 outline-none focus:border-forest-900" />
                </label>
              </div>

              <div className="space-y-2 rounded-2xl bg-white p-4 text-sm text-slate-700 shadow-sm">
                <div className="flex items-center justify-between">
                  <span>Subtotal</span>
                  <strong>₹{subtotal}</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span>Delivery</span>
                  <strong>₹{deliveryCharge}</strong>
                </div>
                <div className="flex items-center justify-between border-t border-black/5 pt-3 text-base text-slate-950">
                  <span className="font-semibold">Total</span>
                  <strong>₹{total}</strong>
                </div>
              </div>

              <button type="button" onClick={handleCheckout} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-950">
                Checkout on WhatsApp
                <MessageCircle className="h-4 w-4" />
              </button>
              <button type="button" onClick={clearCart} className="w-full rounded-full border border-black/10 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-black/5">
                Clear cart
              </button>
              <p className="text-center text-xs leading-5 text-slate-500">Only Cash on Delivery is supported. WhatsApp opens with your final order details.</p>
            </form>
          </div>
        </div>
      </aside>
    </main>
  );
}
