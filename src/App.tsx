import { useEffect, useMemo, useState } from 'react';
import {
  Check, Globe, Heart, MagnifyingGlass, ShoppingBag, Sneaker, Trash, X,
} from '@phosphor-icons/react';
import { dicts, initialLang, t, type Lang } from './i18n';

type Stock = 'in' | 'low' | 'out';
type Product = {
  id: string; nameEn: string; nameAr: string; brand: string; category: string;
  price: number; sizes: number[]; stock: Stock; color: string; isNew: boolean; pop: number; image: string;
};
type CartItem = { id: string; size: number; qty: number };

const LANG_KEY = '062-stride-lang';
const CART_KEY = '062-stride-cart-v1';
const WISH_KEY = '062-stride-wish-v1';

const PRODUCTS: Product[] = [
  { id: 's1', nameEn: 'Velocity Run 3', nameAr: 'فيلوسيتي ران 3', brand: 'Apex', category: 'running', price: 129.47, sizes: [40, 41, 42, 43, 44, 45], stock: 'in', color: '#ea580c', isNew: true, pop: 96, image: 'https://images.pexels.com/photos/1027130/pexels-photo-1027130.jpeg?cs=tinysrgb&dpr=1&w=500' },
  { id: 's2', nameEn: 'Court Classic White', nameAr: 'كورت كلاسيك أبيض', brand: 'Northway', category: 'court', price: 89.93, sizes: [40, 41, 42, 43, 44], stock: 'in', color: '#f5f5f4', isNew: false, pop: 88, image: 'https://images.pexels.com/photos/18202585/pexels-photo-18202585/free-photo-of-white-nike-trainers.jpeg?cs=tinysrgb&dpr=1&w=500' },
  { id: 's3', nameEn: 'Trail Ridge GTX', nameAr: 'ترايل ريدج GTX', brand: 'Summit', category: 'running', price: 154.21, sizes: [41, 42, 43, 44, 45, 46], stock: 'low', color: '#365314', isNew: true, pop: 74, image: 'https://images.pexels.com/photos/31064307/pexels-photo-31064307/free-photo-of-close-up-of-green-sneakers-on-pavement-outdoors.jpeg?cs=tinysrgb&dpr=1&w=500' },
  { id: 's4', nameEn: 'Street Flow Low', nameAr: 'ستريت فلو لو', brand: 'Mono', category: 'lifestyle', price: 74.58, sizes: [40, 41, 42, 43], stock: 'in', color: '#181818', isNew: false, pop: 91, image: 'https://images.pexels.com/photos/28953577/pexels-photo-28953577/free-photo-of-casual-black-sneakers-on-pavement-outdoors.jpeg?cs=tinysrgb&dpr=1&w=500' },
  { id: 's5', nameEn: 'Air Glide Knit', nameAr: 'إير جلايد نيت', brand: 'Apex', category: 'running', price: 139.64, sizes: [42, 43, 44, 45], stock: 'out', color: '#0ea5e9', isNew: false, pop: 82, image: 'https://images.pexels.com/photos/15398044/pexels-photo-15398044/free-photo-of-shoes-and-socks-of-sitting-people.jpeg?cs=tinysrgb&dpr=1&w=500' },
  { id: 's6', nameEn: 'Retro Hoop 82', nameAr: 'ريترو هوب 82', brand: 'Northway', category: 'court', price: 109.37, sizes: [40, 41, 42, 43, 44, 45], stock: 'in', color: '#b45309', isNew: false, pop: 79, image: 'https://images.pexels.com/photos/11962269/pexels-photo-11962269.jpeg?cs=tinysrgb&dpr=1&w=500' },
  { id: 's7', nameEn: 'Cloud Stepper', nameAr: 'كلاود ستيبر', brand: 'Mono', category: 'lifestyle', price: 99.82, sizes: [40, 42, 43, 44], stock: 'low', color: '#f9a8d4', isNew: true, pop: 85, image: 'https://images.pexels.com/photos/3375910/pexels-photo-3375910.jpeg?cs=tinysrgb&dpr=1&w=500' },
  { id: 's8', nameEn: 'Tempo Sprint', nameAr: 'تيمبو سبرينت', brand: 'Veloce', category: 'running', price: 119.19, sizes: [41, 42, 43, 44, 45], stock: 'in', color: '#dc2626', isNew: false, pop: 93, image: 'https://images.pexels.com/photos/13450843/pexels-photo-13450843.jpeg?cs=tinysrgb&dpr=1&w=500' },
  { id: 's9', nameEn: 'Canvas Daily', nameAr: 'كانفس ديلي', brand: 'Mono', category: 'lifestyle', price: 59.71, sizes: [40, 41, 42, 43, 44], stock: 'in', color: '#fef3c7', isNew: false, pop: 67, image: 'https://images.pexels.com/photos/4901935/pexels-photo-4901935.jpeg?cs=tinysrgb&dpr=1&w=500' },
  { id: 's10', nameEn: 'Skyline Runner', nameAr: 'سكاي لاين رانر', brand: 'Veloce', category: 'running', price: 144.86, sizes: [42, 43, 44, 45, 46], stock: 'low', color: '#312e81', isNew: true, pop: 71, image: 'https://images.pexels.com/photos/29548615/pexels-photo-29548615/free-photo-of-trendy-sneakers-on-urban-street.jpeg?cs=tinysrgb&dpr=1&w=500' },
  { id: 's11', nameEn: 'Heritage Court Mid', nameAr: 'هيريتاج كورت ميد', brand: 'Summit', category: 'court', price: 124.53, sizes: [41, 42, 43, 44], stock: 'in', color: '#78350f', isNew: false, pop: 76, image: 'https://images.pexels.com/photos/1851174/pexels-photo-1851174.jpeg?cs=tinysrgb&dpr=1&w=500' },
  { id: 's12', nameEn: 'Night Shift Runner', nameAr: 'نايت شيفت رانر', brand: 'Apex', category: 'running', price: 134.29, sizes: [40, 41, 42, 43, 44, 45], stock: 'out', color: '#1f2937', isNew: false, pop: 69, image: 'https://images.pexels.com/photos/3193204/pexels-photo-3193204.jpeg?cs=tinysrgb&dpr=1&w=500' },
];

const BRANDS = ['Apex', 'Northway', 'Summit', 'Mono', 'Veloce'];
const CATS = ['running', 'court', 'lifestyle'];

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => initialLang(LANG_KEY));
  const dict = dicts[lang];
  const tr = (k: string) => t(dict, k);
  const [cart, setCart] = useState<CartItem[]>(() => load(CART_KEY, []));
  const [wish, setWish] = useState<string[]>(() => load(WISH_KEY, []));
  const [search, setSearch] = useState('');
  const [brand, setBrand] = useState('all');
  const [cat, setCat] = useState('all');
  const [maxPrice, setMaxPrice] = useState(160);
  const [sort, setSort] = useState('popular');
  const [view, setView] = useState<'shop' | 'wishlist'>('shop');
  const [detail, setDetail] = useState<Product | null>(null);
  const [size, setSize] = useState<number | null>(null);
  const [sizeErr, setSizeErr] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderNo, setOrderNo] = useState('');
  const [custName, setCustName] = useState('');
  const [custEmail, setCustEmail] = useState('');
  const [custAddr, setCustAddr] = useState('');
  const [formErrs, setFormErrs] = useState({ name: '', email: '', addr: '' });
  const [toast, setToast] = useState('');
  const [legal, setLegal] = useState<'privacy' | 'terms' | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem(LANG_KEY, lang); } catch { /* storage unavailable */ }
  }, [lang]);
  useEffect(() => { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch { /* noop */ } }, [cart]);
  useEffect(() => { try { localStorage.setItem(WISH_KEY, JSON.stringify(wish)); } catch { /* noop */ } }, [wish]);
  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(''), 3000);
    return () => window.clearTimeout(id);
  }, [toast]);

  const nameOf = (p: Product) => (lang === 'ar' ? p.nameAr : p.nameEn);
  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) =>
      (brand === 'all' || p.brand === brand) &&
      (cat === 'all' || p.category === cat) &&
      p.price <= maxPrice &&
      (search.trim() === '' || `${p.nameEn} ${p.nameAr} ${p.brand}`.toLowerCase().includes(search.trim().toLowerCase())),
    );
    if (sort === 'low') list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === 'high') list = [...list].sort((a, b) => b.price - a.price);
    else if (sort === 'new') list = [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew));
    else list = [...list].sort((a, b) => b.pop - a.pop);
    return list;
  }, [brand, cat, maxPrice, search, sort]);

  const shown = view === 'wishlist' ? filtered.filter((p) => wish.includes(p.id)) : filtered;
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = cart.reduce((s, i) => {
    const p = PRODUCTS.find((x) => x.id === i.id);
    return s + (p ? p.price * i.qty : 0);
  }, 0);

  function addToCart(p: Product, sz: number | null) {
    if (p.stock === 'out') return;
    if (!sz) { setSizeErr(tr('sizeError')); return; }
    setSizeErr('');
    setCart((c) => {
      const found = c.find((i) => i.id === p.id && i.size === sz);
      if (found) return c.map((i) => (i === found ? { ...i, qty: i.qty + 1 } : i));
      return [...c, { id: p.id, size: sz, qty: 1 }];
    });
    setToast(`${nameOf(p)} · ${tr('addToCart')}`);
  }

  function toggleWish(id: string) {
    setWish((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));
  }

  function placeOrder() {
    const errs = {
      name: custName.trim() ? '' : tr('nameError'),
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(custEmail.trim()) ? '' : tr('emailError'),
      addr: custAddr.trim() ? '' : tr('addressError'),
    };
    setFormErrs(errs);
    if (errs.name || errs.email || errs.addr) return;
    setOrderNo(`STR-${Math.floor(10000 + Math.random() * 89999)}`);
    setCart([]);
    setCheckoutOpen(false);
  }

  function stockLabel(p: Product) {
    return p.stock === 'in' ? tr('inStock') : p.stock === 'low' ? tr('lowStock') : tr('outOfStock');
  }
  function stockClass(p: Product) {
    return p.stock === 'in' ? 'bg-[#e6f4f2] text-[#0f766e]' : p.stock === 'low' ? 'bg-[#fdf3e3] text-[#b45309]' : 'bg-[#f5f5f4] text-[#666666]';
  }

  function productCard(p: Product) {
    const wished = wish.includes(p.id);
    return (
      <article key={p.id} className="overflow-hidden rounded-2xl border border-[#e3e3e3] motion-hover hover:shadow-lg">
        <button type="button" onClick={() => { setDetail(p); setSize(null); setSizeErr(''); }} className="block w-full text-start" aria-label={nameOf(p)}>
          <span className="relative block h-40 overflow-hidden">
            <img src={p.image} alt={nameOf(p)} loading="lazy" className="h-full w-full object-cover" />
            {p.isNew && <span className="caption-4 absolute top-2 start-2 rounded-full bg-[#181818] px-2 py-1 text-white">{tr('new')}</span>}
          </span>
        </button>
        <div className="p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="title-2 truncate">{nameOf(p)}</h3>
              <p className="caption-2 text-[#666666]">{p.brand} · {p.category}</p>
            </div>
            <button type="button" onClick={() => toggleWish(p.id)} aria-label={tr('wishlist')} aria-pressed={wished} className="rounded-full p-2 motion-hover hover:bg-[#f5f5f4] active:scale-[0.98]">
              <Heart size={20} weight={wished ? 'fill' : 'regular'} className={wished ? 'text-[#ea580c]' : 'text-[#181818]'} />
            </button>
          </div>
          <div className="mt-2 flex items-center justify-between gap-2">
            <span className="title-2">${p.price.toFixed(2)}</span>
            <span className={`caption-4 rounded-full px-2 py-1 ${stockClass(p)}`}>{stockLabel(p)}</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={() => { setDetail(p); setSize(null); setSizeErr(''); }} className="button-sm flex-1 rounded-xl border border-[#e3e3e3] px-3 py-2 motion-hover hover:bg-[#f5f5f4] active:scale-[0.98]">{tr('selectSize')}</button>
            <button type="button" disabled={p.stock === 'out'} onClick={() => addToCart(p, p.sizes[0])} className="button-sm flex-1 rounded-xl bg-[#ea580c] px-3 py-2 text-white motion-hover hover:bg-[#c2410c] active:scale-[0.98] disabled:opacity-50">{tr('addToCart')}</button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#181818]">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-sm">
        {lang === 'ar' ? 'تخطَّ إلى المحتوى' : 'Skip to content'}
      </a>
      <header className="sticky top-4 z-40 mx-auto max-w-6xl px-4">
        <nav className="flex items-center justify-between gap-2 rounded-2xl border border-[#e3e3e3] bg-white/90 px-4 py-2 backdrop-blur" aria-label="Main">
          <span className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#ea580c] text-white"><Sneaker size={18} weight="bold" /></span>
            <span className="title-1">Stride</span>
            <span className="caption-4 hidden rounded-full bg-[#fff1e6] px-2 py-1 text-[#ea580c] sm:inline">{tr('demoLabel')}</span>
          </span>
          <span className="flex items-center gap-2">
            <button type="button" onClick={() => setView('shop')} className={`button-sm rounded-lg px-3 py-2 motion-hover active:scale-[0.98] ${view === 'shop' ? 'bg-[#181818] text-white' : 'hover:bg-[#f5f5f4]'}`}>{tr('categories')}</button>
            <button type="button" onClick={() => setView('wishlist')} className={`button-sm flex items-center gap-1 rounded-lg px-3 py-2 motion-hover active:scale-[0.98] ${view === 'wishlist' ? 'bg-[#181818] text-white' : 'hover:bg-[#f5f5f4]'}`}>
              <Heart size={16} weight={wish.length ? 'fill' : 'regular'} />{tr('wishlist')} ({wish.length})
            </button>
            <button type="button" onClick={() => setCartOpen(true)} className="button-sm flex items-center gap-1 rounded-lg bg-[#ea580c] px-3 py-2 text-white motion-hover hover:bg-[#c2410c] active:scale-[0.98]">
              <ShoppingBag size={16} />{tr('cart')} ({cartCount})
            </button>
            <button type="button" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className="button-sm flex items-center gap-2 rounded-lg border border-[#e3e3e3] px-3 py-2 motion-hover hover:bg-[#f5f5f4] active:scale-[0.98]">
              <Globe size={16} />{tr('langSwitch')}
            </button>
          </span>
        </nav>
      </header>

      <main id="main">
        <section className="mx-auto max-w-6xl px-4 pt-16 pb-8 text-center">
          <h1 className="heading-1 hero-gradient-light mx-auto max-w-[680px]">{tr('heroTitle')}</h1>
          <p className="body-3 mx-auto mt-4 max-w-[680px] text-[#666666]">{tr('heroSub')}</p>
          <div className="mt-8">
            <button type="button" onClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })} className="button-md rounded-xl bg-[#ea580c] px-3 py-2 text-white motion-hover hover:bg-[#c2410c] active:scale-[0.98]">{tr('heroCta')}</button>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-8" aria-label="Tagline">
          <p className="heading-3 mx-auto max-w-[680px] text-center">{tr('tagline')}</p>
        </section>

        <section id="shop" className="mx-auto max-w-6xl px-4 py-8">
          <div className="flex flex-col gap-4 rounded-2xl border border-[#e3e3e3] p-4 lg:flex-row lg:items-end">
            <div className="flex-1">
              <label htmlFor="search" className="title-4 block">{tr('searchPh')}</label>
              <div className="relative mt-2">
                <MagnifyingGlass size={18} className="absolute top-1/2 start-3 -translate-y-1/2 text-[#9b9b9b]" />
                <input id="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder={tr('searchPh')} className="body-3 w-full rounded-xl border border-[#e3e3e3] py-2 pe-3 ps-10" />
              </div>
            </div>
            <div>
              <label htmlFor="brand" className="title-4 block">{tr('brand')}</label>
              <select id="brand" value={brand} onChange={(e) => setBrand(e.target.value)} className="body-3 mt-2 rounded-xl border border-[#e3e3e3] px-3 py-2">
                <option value="all">{tr('all')}</option>
                {BRANDS.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="cat" className="title-4 block">{tr('category')}</label>
              <select id="cat" value={cat} onChange={(e) => setCat(e.target.value)} className="body-3 mt-2 rounded-xl border border-[#e3e3e3] px-3 py-2">
                <option value="all">{tr('all')}</option>
                {CATS.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="sort" className="title-4 block">{tr('sort')}</label>
              <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)} className="body-3 mt-2 rounded-xl border border-[#e3e3e3] px-3 py-2">
                <option value="popular">{tr('sortPopular')}</option>
                <option value="low">{tr('sortLow')}</option>
                <option value="high">{tr('sortHigh')}</option>
                <option value="new">{tr('sortNew')}</option>
              </select>
            </div>
            <div className="min-w-40">
              <label htmlFor="price" className="title-4 block">{tr('maxPrice')} · ${maxPrice}</label>
              <input id="price" type="range" min={50} max={160} step={1} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="mt-4 w-full accent-[#ea580c]" />
            </div>
            <button type="button" onClick={() => { setSearch(''); setBrand('all'); setCat('all'); setMaxPrice(160); setSort('popular'); }} className="button-sm rounded-xl border border-[#e3e3e3] px-3 py-2 motion-hover hover:bg-[#f5f5f4] active:scale-[0.98]">{tr('clearFilters')}</button>
          </div>

          {shown.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-[#e3e3e3] p-8 text-center">
              <Sneaker size={40} className="mx-auto text-[#9b9b9b]" />
              <p className="title-2 mt-4">{view === 'wishlist' ? tr('wishlistEmpty') : tr('noResults')}</p>
              <p className="body-6 mt-2 text-[#666666]">{view === 'wishlist' ? tr('wishlistEmptyBody') : tr('noResultsBody')}</p>
            </div>
          ) : (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {shown.map((p) => productCard(p))}
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-[#e3e3e3] py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4">
          <p className="caption-2 text-[#666666]">{tr('footerNote')}</p>
          <span className="flex gap-4">
            <button type="button" onClick={() => setLegal('privacy')} className="caption-2 underline motion-hover hover:text-[#ea580c]">{tr('privacy')}</button>
            <button type="button" onClick={() => setLegal('terms')} className="caption-2 underline motion-hover hover:text-[#ea580c]">{tr('terms')}</button>
          </span>
        </div>
      </footer>

      {detail && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-4 sm:items-center" role="dialog" aria-modal="true" aria-label={nameOf(detail)}>
          <div className="w-full max-w-lg rounded-2xl bg-white p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="heading-6">{nameOf(detail)}</h2>
                <p className="caption-2 mt-1 text-[#666666]">{detail.brand} · {detail.category}</p>
              </div>
              <button type="button" onClick={() => setDetail(null)} className="rounded-lg p-2 motion-hover hover:bg-[#f5f5f4]" aria-label={tr('close')}><X size={18} /></button>
            </div>
            <div className="mt-4 h-40 overflow-hidden rounded-2xl">
              <img src={detail.image} alt={nameOf(detail)} loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="heading-5">${detail.price.toFixed(2)}</span>
              <span className={`caption-4 rounded-full px-2 py-1 ${stockClass(detail)}`}>{stockLabel(detail)}</span>
            </div>
            <div className="mt-4">
              <span className="title-4 block">{tr('size')}</span>
              <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label={tr('size')}>
                {detail.sizes.map((s) => (
                  <button key={s} type="button" role="radio" aria-checked={size === s} onClick={() => setSize(s)} className={`button-sm h-10 w-12 rounded-lg border motion-hover active:scale-[0.98] ${size === s ? 'border-[#181818] bg-[#181818] text-white' : 'border-[#e3e3e3] hover:bg-[#f5f5f4]'}`}>{s}</button>
                ))}
              </div>
              {sizeErr && <p className="caption-2 mt-2 text-[#c2410c]" role="alert">{sizeErr}</p>}
            </div>
            <div className="mt-6 flex gap-2">
              <button type="button" disabled={detail.stock === 'out'} onClick={() => { addToCart(detail, size); if (size) setDetail(null); }} className="button-sm flex-1 rounded-xl bg-[#ea580c] px-3 py-2 text-white motion-hover hover:bg-[#c2410c] active:scale-[0.98] disabled:opacity-50">{tr('addToCart')}</button>
              <button type="button" onClick={() => toggleWish(detail.id)} className="button-sm flex items-center gap-2 rounded-xl border border-[#e3e3e3] px-3 py-2 motion-hover hover:bg-[#f5f5f4] active:scale-[0.98]">
                <Heart size={16} weight={wish.includes(detail.id) ? 'fill' : 'regular'} className={wish.includes(detail.id) ? 'text-[#ea580c]' : ''} />{tr('wishlist')}
              </button>
            </div>
          </div>
        </div>
      )}

      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40" role="dialog" aria-modal="true" aria-label={tr('cart')}>
          <div className="flex h-full w-full max-w-md flex-col bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="heading-6">{tr('cart')} ({cartCount})</h2>
              <button type="button" onClick={() => setCartOpen(false)} className="rounded-lg p-2 motion-hover hover:bg-[#f5f5f4]" aria-label={tr('close')}><X size={18} /></button>
            </div>
            {cart.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center text-center">
                <ShoppingBag size={40} className="text-[#9b9b9b]" />
                <p className="title-2 mt-4">{tr('cartEmpty')}</p>
                <p className="body-6 mt-2 text-[#666666]">{tr('cartEmptyBody')}</p>
                <button type="button" onClick={() => setCartOpen(false)} className="button-sm mt-6 rounded-xl bg-[#181818] px-3 py-2 text-white motion-hover active:scale-[0.98]">{tr('continueShopping')}</button>
              </div>
            ) : (
              <>
                <ul className="mt-4 flex-1 space-y-2 overflow-y-auto">
                  {cart.map((item, idx) => {
                    const p = PRODUCTS.find((x) => x.id === item.id);
                    if (!p) return null;
                    return (
                      <li key={`${item.id}-${item.size}`} className="flex items-center gap-3 rounded-xl border border-[#e3e3e3] p-3">
                        <img src={p.image} alt="" loading="lazy" className="h-12 w-12 shrink-0 rounded-lg object-cover" />
                        <span className="min-w-0 flex-1">
                          <span className="body-5 block truncate">{nameOf(p)}</span>
                          <span className="caption-5 block text-[#666666]">{tr('size')} {item.size} · ${(p.price * item.qty).toFixed(2)}</span>
                        </span>
                        <span className="flex items-center gap-2">
                          <button type="button" onClick={() => setCart((c) => c.map((x, i) => (i === idx ? { ...x, qty: Math.max(1, x.qty - 1) } : x)))} className="button-sm h-8 w-8 rounded-lg border border-[#e3e3e3] motion-hover hover:bg-[#f5f5f4]" aria-label="-">−</button>
                          <span className="body-5 w-4 text-center">{item.qty}</span>
                          <button type="button" onClick={() => setCart((c) => c.map((x, i) => (i === idx ? { ...x, qty: x.qty + 1 } : x)))} className="button-sm h-8 w-8 rounded-lg border border-[#e3e3e3] motion-hover hover:bg-[#f5f5f4]" aria-label="+">+</button>
                          <button type="button" onClick={() => setCart((c) => c.filter((_, i) => i !== idx))} className="rounded-lg p-2 text-[#c2410c] motion-hover hover:bg-[#f5f5f4]" aria-label={tr('remove')}><Trash size={16} /></button>
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-4 border-t border-[#e3e3e3] pt-4">
                  <div className="flex justify-between"><span className="body-5">{tr('subtotal')}</span><span className="title-2">${subtotal.toFixed(2)}</span></div>
                  <button type="button" onClick={() => { setCartOpen(false); setCheckoutOpen(true); }} className="button-md mt-4 w-full rounded-xl bg-[#ea580c] px-3 py-2 text-white motion-hover hover:bg-[#c2410c] active:scale-[0.98]">{tr('checkout')} · ${subtotal.toFixed(2)}</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {checkoutOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-4 sm:items-center" role="dialog" aria-modal="true" aria-label={tr('checkout')}>
          <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="heading-6">{tr('checkout')}</h2>
              <button type="button" onClick={() => setCheckoutOpen(false)} className="rounded-lg p-2 motion-hover hover:bg-[#f5f5f4]" aria-label={tr('close')}><X size={18} /></button>
            </div>
            <p className="caption-2 mt-2 rounded-xl bg-[#fff1e6] px-3 py-2 text-[#ea580c]">{tr('checkoutDemo')} · {tr('checkoutNote')}</p>
            <div className="mt-4 space-y-4">
              <div>
                <label htmlFor="co-name" className="title-4 block">{tr('name')}</label>
                <input id="co-name" value={custName} onChange={(e) => setCustName(e.target.value)} className="body-3 mt-2 w-full rounded-xl border border-[#e3e3e3] px-3 py-2" />
                {formErrs.name && <p className="caption-2 mt-2 text-[#c2410c]" role="alert">{formErrs.name}</p>}
              </div>
              <div>
                <label htmlFor="co-email" className="title-4 block">{tr('email')}</label>
                <input id="co-email" value={custEmail} onChange={(e) => setCustEmail(e.target.value)} dir="ltr" className="body-3 mt-2 w-full rounded-xl border border-[#e3e3e3] px-3 py-2" />
                {formErrs.email && <p className="caption-2 mt-2 text-[#c2410c]" role="alert">{formErrs.email}</p>}
              </div>
              <div>
                <label htmlFor="co-addr" className="title-4 block">{tr('address')}</label>
                <textarea id="co-addr" value={custAddr} onChange={(e) => setCustAddr(e.target.value)} rows={2} className="body-3 mt-2 w-full rounded-xl border border-[#e3e3e3] px-3 py-2" />
                {formErrs.addr && <p className="caption-2 mt-2 text-[#c2410c]" role="alert">{formErrs.addr}</p>}
              </div>
              <div className="flex justify-between border-t border-[#e3e3e3] pt-4"><span className="body-5">{tr('total')}</span><span className="title-2">${subtotal.toFixed(2)}</span></div>
              <button type="button" onClick={placeOrder} className="button-md w-full rounded-xl bg-[#ea580c] px-3 py-2 text-white motion-hover hover:bg-[#c2410c] active:scale-[0.98]">{tr('placeOrder')}</button>
            </div>
          </div>
        </div>
      )}

      {orderNo && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-4 sm:items-center" role="dialog" aria-modal="true" aria-label={tr('orderDone')}>
          <div className="w-full max-w-md rounded-2xl bg-white p-6 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#e6f4f2] text-[#0f766e]"><Check size={24} weight="bold" /></span>
            <h2 className="heading-6 mt-4">{tr('orderDone')}</h2>
            <p className="body-6 mt-2 text-[#666666]">{tr('orderDoneBody')}</p>
            <p className="title-2 mt-4">{tr('orderNumber')}: <span dir="ltr">{orderNo}</span></p>
            <button type="button" onClick={() => setOrderNo('')} className="button-sm mt-6 rounded-xl bg-[#181818] px-3 py-2 text-white motion-hover active:scale-[0.98]">{tr('continueShopping')}</button>
          </div>
        </div>
      )}

      {legal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-4 sm:items-center" role="dialog" aria-modal="true" aria-label={tr(legal)}>
          <div className="w-full max-w-md rounded-2xl bg-white p-6">
            <div className="flex items-center justify-between"><h2 className="heading-6">{tr(legal)}</h2><button type="button" onClick={() => setLegal(null)} className="rounded-lg p-2 motion-hover hover:bg-[#f5f5f4]" aria-label={tr('close')}><X size={18} /></button></div>
            <p className="body-3 mt-4 text-[#666666]">{tr(legal === 'privacy' ? 'privacyBody' : 'termsBody')}</p>
            <button type="button" onClick={() => setLegal(null)} className="button-sm mt-6 rounded-xl bg-[#181818] px-3 py-2 text-white motion-hover active:scale-[0.98]">{tr('close')}</button>
          </div>
        </div>
      )}
      {toast && (
        <div className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-[#181818] px-4 py-2 text-sm text-white shadow-lg" role="status">{toast}</div>
      )}
    </div>
  );
}
