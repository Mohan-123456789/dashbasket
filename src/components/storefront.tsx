"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";

type Product = { id: number; name: string; category: string; unit: string; price: number; mrp: number; emoji: string; color: string; badge: string; rating: number; stock: number };
type OrderReceipt = { code: string; subtotal: number; deliveryFee: number; total: number; status: string; paymentMethod: string };
const categoryTiles = [
  { name: "Paan Corner", value: "Snacks", image: "/images/coriander.jpg" },
  { name: "Dairy, Bread & Eggs", value: "Dairy", image: "/images/milk.jpg" },
  { name: "Fruits & Vegetables", value: "Fresh produce", image: "/images/fresh-produce.jpg" },
  { name: "Cold Drinks & Juices", value: "Drinks", image: "/images/orange-juice.jpg" },
  { name: "Snacks & Munchies", value: "Snacks", image: "/images/potato-chips.jpg" },
  { name: "Breakfast & Instant Food", value: "Snacks", image: "/images/grains-category.jpg" },
  { name: "Sweet Tooth", value: "Snacks", image: "/images/sweets-category.jpg" },
  { name: "Bakery & Biscuits", value: "Dairy", image: "/images/bread.jpg" },
  { name: "Tea, Coffee & Milk Drinks", value: "Drinks", image: "/images/coffee-category.jpg" },
  { name: "Atta, Rice & Dal", value: "Snacks", image: "/images/grains-category.jpg" },
  { name: "Masala, Oil & More", value: "Masala, Oil & More", image: "/images/spices-category.jpg" },
  { name: "Sauces & Spreads", value: "Snacks", image: "/images/peanut-butter.jpg" },
  { name: "Chicken, Meat & Fish", value: "All", image: "/images/fish-category.jpg" },
  { name: "Organic & Healthy Living", value: "Fresh produce", image: "/images/vegetables-market.jpg" },
  { name: "Baby Care", value: "Personal care", image: "/images/baby-category.jpg" },
  { name: "Pharma & Wellness", value: "Personal care", image: "/images/pharmacy-category.jpg" },
  { name: "Cleaning Essentials", value: "Household", image: "/images/cleaning.jpg" },
  { name: "Home & Office", value: "Stationery & pets", image: "/images/desk-lamp.jpg" },
  { name: "Personal Care", value: "Personal care", image: "/images/skincare.jpg" },
  { name: "Pet Care", value: "Stationery & pets", image: "/images/pet-category.jpg" },
];
const railGroups = [
  { title: "Vegetables", filter: "Vegetables", values: ["Vegetables"], emoji: "🥬" },
  { title: "Fruits", filter: "Fruits", values: ["Fruits"], emoji: "🍎" },
  { title: "Dairy, Bread & Eggs", filter: "Dairy", values: ["Dairy"], emoji: "🥛" },
  { title: "Snacks & Munchies", filter: "Snacks", values: ["Snacks"], emoji: "🍿" },
  { title: "Masala, Oil & More", filter: "Masala, Oil & More", values: ["Masala, Oil & More"], emoji: "🧂" },
  { title: "Cold Drinks & Juices", filter: "Drinks", values: ["Drinks"], emoji: "🧃" },
  { title: "Cleaning Essentials", filter: "Household", values: ["Household"], emoji: "🧹" },
  { title: "Pooja & Festive", filter: "Pooja", values: ["Pooja"], emoji: "🪔" },
  { title: "Home, Office & Pets", filter: "Stationery & pets", values: ["Stationery & pets"], emoji: "🏠" },
  { title: "Personal Care", filter: "Personal care", values: ["Personal care"], emoji: "🧴" },
  { title: "Electronics & Accessories", filter: "Electronics", values: ["Electronics"], emoji: "🔌" },
];
const money = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;
const masalaProductIcons: Record<string, string> = {
  "Coriander powder": "🫙", "Cumin powder": "🟤", "Cumin seeds": "🌾", "Turmeric spice powder": "🟡",
  "Kashmiri chilli powder": "🌶️", "Red chilli powder": "🔥", "Garam masala": "🍛", "Sambar powder": "🥣",
  "Black pepper powder": "⚫", "Mustard seeds": "🌱", "Fennel seeds": "🌿", "Green cardamom": "🫛",
  "Cinnamon sticks": "🪵", "Kitchen king masala": "🍲", "Sunflower oil": "🌻", "Groundnut oil": "🥜",
  "Mustard oil": "🫒", "Olive oil": "🧴", "Pure ghee": "🧈", "Iodized salt": "🧂",
  "White sugar": "🍬", "Jaggery powder": "🟠",
};

function productIcon(product: Product) {
  return masalaProductIcons[product.name] || product.emoji;
}

function ProductPack({ product, compact = false }: { product: Product; compact?: boolean }) {
  const name = product.name.toLowerCase();
  const shape = product.category === "Drinks" || name.includes("oil") ? "bottle" : name.includes("ghee") || name.includes("spread") || name.includes("ice cream") ? "jar" : "pouch";
  const brand = ["Uncle Chipps", "Lay's", "Bingo", "Pringles", "Haldiram's", "Kurkure", "Cheetos", "Doritos", "Parle-G", "Marie Gold", "Good Day", "Britannia", "Monaco", "Krackjack", "Hide & Seek", "Milk Bikis", "Oreo", "Bourbon", "Dark Fantasy", "Sunfeast", "Cadbury", "Kit Kat", "Snickers", "Ferrero", "Maggi", "Yippee", "Top Ramen", "Ching's", "Knorr", "MTR", "Gits", "ITC", "RiteBite", "Yoga Bar", "Kellogg's", "Quaker", "Coca-Cola", "Thums Up", "Pepsi", "Sprite", "Limca", "Fanta", "Mountain Dew", "Mirinda", "Real", "Tropicana", "Paper Boat", "Minute Maid", "Red Bull", "Monster", "Gatorade", "Nescafe", "Sleepy Owl", "Starbucks", "Amul", "Cavin's", "Kwality Walls", "Baskin Robbins", "Havmor", "Naturals", "Mother Dairy", "Vadilal"].find((candidate) => name.startsWith(candidate.toLowerCase())) || "DASHBASKET";
  const palette = ["#df3e32", "#e5a400", "#28874c", "#345fbc", "#8d43a7", "#e06a24", "#176e75"];
  const hash = [...product.name].reduce((total, char) => total + char.charCodeAt(0), 0);
  const accent = name.includes("chilli") || name.includes("tomato") || name.includes("masala") ? "#c74c35" :
    name.includes("turmeric") ? "#d1a016" : name.includes("oil") || name.includes("ghee") ? "#52864d" :
    name.includes("salt") || name.includes("sugar") ? "#518cb5" : palette[hash % palette.length];
  return <div className={`catalog-pack pack-${shape}${compact ? " compact" : ""}`} style={{ "--pack-accent": accent } as CSSProperties} role="img" aria-label={`${product.name} ${shape} package`}>
    {shape === "bottle" && <span className="pack-cap"/>}
    <span className="pack-brand">{brand}</span>
    <span className="pack-mark">{productIcon(product)}</span>
    <b className="pack-title">{product.name}</b>
    <small className="pack-unit">{product.unit}</small>
  </div>;
}

function productPhoto(product: Product) {
  const name = product.name.toLowerCase();
  // Use the bundled catalog photos so cards work offline without a photo API.
  if (name.includes("chips") || name.includes("nachos") || name.includes("popcorn") || name.includes("puffs") || name.includes("bhujia") || name.includes("sev") || name.includes("namkeen") || name.includes("khakhra") || name.includes("murukku") || name.includes("papad") || name.includes("makhana") || name.includes("samosa") || name.includes("momos") || name.includes("fries")) return "/images/potato-chips.jpg";
  if (["biscuit", "cookie", "rusk", "khari"].some((word) => name.includes(word))) return "/images/bread.jpg";
  if (["protein bar", "granola bar", "chia seed", "trail mix", "roasted chana", "puffed rice", "poha", "noodle", "pasta", "instant soup", "ready-to-eat", "frozen"].some((word) => name.includes(word))) return "/images/grains-category.jpg";
  if (name.includes("sweet potato")) return "/images/pumpkin.jpg";
  if (name.includes("raw mango") || name.includes("raw papaya")) return "/images/fresh-produce.jpg";
  if (name.includes("raw banana")) return "/images/raw-banana.jpg";
  if (name.includes("juice")) return "/images/orange-juice.jpg";
  if (name.includes("packaged water") || name.includes("water bottle")) return "/images/water-bottle.jpg";
  if (name.includes("coconut water")) return "/images/coconut.jpg";
  if (name.includes("earbud")) return "/images/earbuds.jpg";
  if (name.includes("speaker")) return "/images/speaker.jpg";
  if (name.includes("power bank") || name.includes("battery")) return "/images/powerbank.jpg";
  if (name.includes("desk lamp") || name.includes("bulb")) return "/images/desk-lamp.jpg";
  if (["charger", "extension", "plug", "cable", "tape", "glue"].some((word) => name.includes(word))) return "/images/charger.jpg";
  if (name.includes("coffee")) return "/images/coffee-category.jpg";
  if (["fruit jam", "chocolate spread", "mayonnaise", "ketchup", "salsa", "honey"].some((word) => name.includes(word))) return "/images/peanut-butter.jpg";
  if (["dry fruit", "date", "raisin"].some((word) => name.includes(word))) return "/images/dates.jpg";
  if (name.includes("tomato")) return "/images/tomatoes.jpg";
  if (name.includes("potato")) return "/images/potatoes.jpg";
  if (name.includes("onion")) return "/images/onions.jpg";
  if (name.includes("carrot")) return "/images/carrots.jpg";
  if (name.includes("cucumber")) return "/images/cucumber.jpg";
  if (name.includes("spinach")) return "/images/spinach.jpg";
  if (name.includes("capsicum")) return "/images/green-capsicum.jpg";
  if (name.includes("cauliflower")) return "/images/cauliflower.jpg";
  if (name.includes("broccoli")) return "/images/broccoli.jpg";
  if (name.includes("peas")) return "/images/peas.jpg";
  if (name.includes("garlic")) return "/images/garlic.jpg";
  if (name.includes("ginger")) return "/images/ginger.jpg";
  if (name.includes("chilli")) return "/images/green-chillies.jpg";
  if (name.includes("lemon")) return "/images/lemons.jpg";
  if (name.includes("brinjal")) return "/images/brinjal.jpg";
  if (name.includes("lady finger")) return "/images/okra.jpg";
  if (name.includes("pumpkin")) return "/images/pumpkin.jpg";
  if (name.includes("beans")) return "/images/green-beans.jpg";
  if (name.includes("corn")) return "/images/sweet-corn.jpg";
  if (["coriander", "curry leaves", "mint", "methi", "dill", "parsley", "basil", "amaranth"].some((word) => name.includes(word))) return "/images/coriander.jpg";
  if (["beetroot", "radish", "turnip"].some((word) => name.includes(word))) return "/images/carrots.jpg";
  if (["bottle gourd", "ridge gourd", "snake gourd", "bitter gourd", "ash gourd", "ivy gourd", "zucchini"].some((word) => name.includes(word))) return "/images/cucumber.jpg";
  if (["cabbage", "lettuce", "spring onion"].some((word) => name.includes(word))) return "/images/spinach.jpg";
  if (name.includes("mushroom")) return "/images/fresh-produce.jpg";
  if (name.includes("banana")) return "/images/bananas.jpg";
  if (name.includes("apple")) return "/images/apples.jpg";
  if (name.includes("mosambi") || name.includes("orange")) return "/images/oranges.jpg";
  if (name.includes("mango")) return "/images/mangoes.jpg";
  if (name.includes("pomegranate")) return "/images/pomegranate.jpg";
  if (name.includes("grape")) return "/images/grapes.jpg";
  if (name.includes("watermelon") || name.includes("muskmelon")) return "/images/watermelon.jpg";
  if (name.includes("papaya")) return "/images/papaya.jpg";
  if (name.includes("pineapple")) return "/images/pineapple.jpg";
  if (name.includes("guava")) return "/images/guava.jpg";
  if (name.includes("kiwi")) return "/images/kiwi.jpg";
  if (name.includes("pear")) return "/images/pear.jpg";
  if (name.includes("plum")) return "/images/plum.jpg";
  if (name.includes("strawber")) return "/images/strawberries.jpg";
  if (name.includes("blueber")) return "/images/blueberries.jpg";
  if (name.includes("dragon fruit")) return "/images/dragon-fruit.jpg";
  if (name.includes("avocado")) return "/images/avocado.jpg";
  if (name.includes("custard apple")) return "/images/custard-apple.jpg";
  if (name.includes("coconut")) return "/images/coconut.jpg";
  if (name.includes("cut fruit") || name.includes("fruit basket") || product.category === "Fruits") return "/images/fresh-produce.jpg";
  if (name.includes("milk") || name.includes("lassi") || name.includes("buttermilk")) return "/images/milk.jpg";
  if (name.includes("egg")) return "/images/eggs.jpg";
  if (name.includes("butter")) return "/images/butter.jpg";
  if (["bread", "biscuit", "cookie", "rusk"].some((word) => name.includes(word))) return "/images/bread.jpg";
  if (["almond", "cashew", "walnut", "peanut", "trail mix", "nut"].some((word) => name.includes(word))) return "/images/peanut-butter.jpg";
  if (["chocolate", "candy", "sweet", "ice cream", "kulfi", "dessert", "cake", "gulab jamun"].some((word) => name.includes(word))) return "/images/sweets-category.jpg";
  if (["atta", "rice", "dal", "oat", "granola"].some((word) => name.includes(word))) return "/images/grains-category.jpg";
  if (["dish", "clean", "detergent", "softener", "phenyl", "bleach", "sanitizer", "toilet", "floor", "broom", "mop", "scrub", "sponge", "brush", "wipe", "cloth", "glove", "bucket", "mug", "tissue", "paper", "napkin", "garbage", "foil", "wrap", "disposable", "pouch", "mosquito", "cockroach", "freshener", "matchbox", "candle", "lighter", "hanger", "clothespin", "laundry"].some((word) => name.includes(word))) return "/images/cleaning.jpg";
  if (product.category === "Household") return "/images/cleaning.jpg";
  if (product.category === "Pooja") return name.includes("flower") || name.includes("garland") ? "/images/coriander.jpg" : "/images/spices-category.jpg";
  if (product.category === "Stationery & pets") return name.includes("pet") ? "/images/pet-category.jpg" : name.includes("cable") ? "/images/charger.jpg" : "/images/desk-lamp.jpg";
  if (product.category === "Snacks") return "/images/potato-chips.jpg";
  if (product.category === "Drinks") return "/images/orange-juice.jpg";
  if (product.category === "Vegetables") return "/images/vegetables-market.jpg";
  if (product.category === "Fruits") return "/images/fresh-produce.jpg";
  if (product.category === "Dairy") return "/images/milk.jpg";
  if (product.category === "Electronics") return "/images/earbuds.jpg";
  if (product.category === "Masala, Oil & More") return "/images/spices-category.jpg";
  if (product.category === "Personal care") return "/images/skincare.jpg";
  return "/images/fresh-produce.jpg";
}
function SearchIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.6"/><path d="m16 16 4.3 4.3"/></svg>; }
function BagIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l1 12H4L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg>; }
function PinIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.2"/></svg>; }

export default function Storefront() {
  const [products, setProducts] = useState<Product[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<Record<number, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");
  const [orderError, setOrderError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);
  const [toast, setToast] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("dashbasket-cart-v1");
      if (saved) {
        const parsed = JSON.parse(saved) as Record<string, unknown>;
        const safeCart: Record<number, number> = {};
        for (const [rawId, rawQuantity] of Object.entries(parsed)) {
          const id = Number(rawId);
          const quantity = Number(rawQuantity);
          if (Number.isSafeInteger(id) && id > 0 && Number.isSafeInteger(quantity) && quantity > 0 && quantity <= 30) safeCart[id] = quantity;
        }
        setCart(safeCart);
      }
    } catch { localStorage.removeItem("dashbasket-cart-v1"); }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem("dashbasket-cart-v1", JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    const controller = new AbortController();
    async function loadCatalog() {
      try {
        const response = await fetch("/api/products", { signal: controller.signal, cache: "no-store" });
        if (!response.ok) throw new Error("We could not load the products.");
        const data = await response.json() as { products: Product[] };
        setProducts(data.products);
        setApiError("");
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setApiError(error instanceof Error ? error.message : "Something went wrong.");
      } finally { if (!controller.signal.aborted) setLoading(false); }
    }
    void loadCatalog();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!cartOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setCartOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    document.body.classList.add("drawer-open");
    return () => { window.removeEventListener("keydown", closeOnEscape); document.body.classList.remove("drawer-open"); };
  }, [cartOpen]);

  useEffect(() => {
    const focusSearch = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const cartLines = useMemo(() => Object.entries(cart).flatMap(([id, quantity]) => {
    const product = products.find(item => item.id === Number(id));
    return product && quantity > 0 ? [{ product, quantity }] : [];
  }), [cart, products]);
  const visibleProducts = useMemo(() => products.filter(product => (activeCategory === "All" || (activeCategory === "Fresh produce" ? product.category === "Vegetables" || product.category === "Fruits" : product.category === activeCategory)) && (!query.trim() || `${product.name} ${product.category}`.toLowerCase().includes(query.trim().toLowerCase()))), [products, activeCategory, query]);
  const cartCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  const subtotal = cartLines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  const deliveryFee = subtotal === 0 || subtotal >= 199 ? 0 : 25;
  const total = subtotal + deliveryFee;
  const savings = cartLines.reduce((sum, line) => sum + Math.max(0, line.product.mrp - line.product.price) * line.quantity, 0);

  function updateQuantity(id: number, change: number) {
    setCart(current => {
      const next = { ...current };
      const quantity = (next[id] || 0) + change;
      if (quantity <= 0) delete next[id]; else next[id] = Math.min(quantity, 30);
      return next;
    });
  }

  async function placeOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setOrderError("");
    setSubmitting(true);
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: { name: form.get("name"), phone: form.get("phone"), address: form.get("address") },
          items: cartLines.map(line => ({ productId: line.product.id, quantity: line.quantity })),
        }),
      });
      const data = await response.json() as { order?: OrderReceipt; error?: string };
      if (!response.ok || !data.order) throw new Error(data.error || "Your order could not be placed. Please try again.");
      setReceipt(data.order);
      setProducts(current => current.map(product => ({ ...product, stock: Math.max(0, product.stock - (cart[product.id] || 0)) })));
      setCart({});
      setActiveCategory("All");
      setQuery("");
    } catch (error) {
      setOrderError(error instanceof Error ? error.message : "Network error. Please check your connection.");
    } finally { setSubmitting(false); }
  }

  function renderProductCard(product: Product, index: number) {
    const quantity = cart[product.id] || 0;
    const discount = Math.max(0, Math.round((1 - product.price / product.mrp) * 100));
    return <article className="product-card" key={product.id} style={{ animationDelay: `${Math.min(index % 10, 8) * 35}ms` }}>
      {discount > 0 && <span className="deal-ribbon">{discount}%<br/>OFF</span>}
      <div className="product-image" style={{ background: product.color }}>{["Masala, Oil & More", "Snacks", "Drinks"].includes(product.category) ? <ProductPack product={product}/> : <img className="product-photo" src={productPhoto(product)} alt={product.name} loading={index < 5 ? "eager" : "lazy"}/>}</div>
      <div className="product-details"><span className="quick-time">◴ &nbsp;15–20 MIN</span><h3>{product.name}</h3><p className="product-unit">{product.unit}</p>
        <div className="product-pricing"><span><b>{money(product.price)}</b>{product.mrp > product.price && <del>{money(product.mrp)}</del>}</span>{quantity ? <div className="quantity-control product-quantity-control" aria-label={`${quantity} ${product.name} in basket`}><button type="button" onClick={() => updateQuantity(product.id, -1)} aria-label={`Remove one ${product.name}`}>−</button><span>{quantity}</span><button type="button" onClick={() => updateQuantity(product.id, 1)} disabled={quantity >= product.stock} aria-label={`Add one ${product.name}`}>+</button></div> : <button type="button" className="add-button" onClick={() => product.stock > 0 && updateQuantity(product.id, 1)} disabled={product.stock <= 0} aria-label={`Add ${product.name} to basket`}>ADD</button>}</div>
      </div>
    </article>;
  }

  return <>
    <header className="header-wrap">
      <div className="header-top">
        <a className="logo" href="#top" aria-label="DashBasket home"><span className="logo-mark">d<span>✳</span></span><span className="logo-word">dash<span>basket</span><small>good things, in a dash</small></span></a>
        <button className="delivery-location" type="button" onClick={() => setToast("Enter your delivery address at checkout") }><span><small>DELIVERY IN</small><b>15–20 minutes <span className="chevron">⌄</span></b><small className="location-subtitle">Your neighbourhood</small></span></button>
        <div className="delivery-promise"><span className="promise-bolt">ϟ</span><div><b>Fast delivery</b><small>Fresh picks nearby</small></div></div>
        <label className="search-box"><SearchIcon /><input ref={searchRef} value={query} onChange={event => setQuery(event.target.value)} placeholder='Search "milk", fruits, snacks...' aria-label="Search products"/></label>
        <button className="account-button" type="button" onClick={() => setToast("Account sign-in is coming soon")}>Sign in</button>
        <button className="basket-button" type="button" onClick={() => { setReceipt(null); setCartOpen(true); }}><BagIcon /><span>Basket</span><b>{cartCount}</b></button>
      </div>
    </header>

    <main id="top">
      <section className="hero-section">
        <div className="hero-copy"><div className="hero-kicker"><span className="live-dot"/> DASHBASKET QUICK STORE</div><h1>Stock up on<br/>daily essentials</h1><p>Farm-fresh fruit and vegetables, milk, snacks and more, brought to your door.</p><button className="hero-button" onClick={() => document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" })}>Shop now <span>→</span></button></div>
        <div className="hero-scene"><img className="hero-photo" src="/images/fresh-produce.jpg" alt="Fresh produce in a grocery store"/><div className="hero-photo-shade"/><div className="hero-delivery"><span>ϟ</span><div><b>Quick delivery</b><small>Everyday favourites nearby</small></div></div></div>
      </section>

      <section className="promo-grid" aria-label="Featured aisles">
        <button className="promo-card promo-produce" onClick={() => { setActiveCategory("Fresh produce"); document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" }); }}><span>FRESH FROM THE MARKET</span><b>Fruit &amp; vegetables<br/>for every day</b><i>Shop produce →</i></button>
        <button className="promo-card promo-home" onClick={() => { setActiveCategory("Household"); document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" }); }}><span>HOME ESSENTIALS</span><b>Keep the home<br/>running smoothly</b><i>Shop home care →</i></button>
        <button className="promo-card promo-snacks" onClick={() => { setActiveCategory("Snacks"); document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" }); }}><span>SNACK BREAK</span><b>Something tasty<br/>for everyone</b><i>Shop snacks →</i></button>
      </section>

      <section className="category-section" aria-label="Browse categories"><div className="section-label"><div><h2>Shop by category</h2></div><button className="see-all" onClick={() => { setActiveCategory("All"); setQuery(""); }}>See all categories</button></div><div className="category-grid">{categoryTiles.map((category, index) => <button key={`${category.name}-${index}`} className="category-tile" onClick={() => { setActiveCategory(category.value); document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth", block: "start" }); }}><span className="category-art"><img src={category.image} alt="" loading="lazy"/></span><span className="category-name">{category.name}</span></button>)}</div></section>

      <section className="shop-section" id="shop">
        <div className="shop-heading"><div><span className="eyebrow">FRESH PICKS & EVERYDAY ESSENTIALS</span><h2>{activeCategory === "All" ? (query.trim() ? "Search results" : "Popular near you") : activeCategory}<span>.</span></h2><p>Demo prices and stock are illustrative; availability and fees may vary.</p></div><div className="sort-pill"><span className="sort-dot"/> {visibleProducts.length} items</div></div>
        {apiError ? <div className="error-state"><b>We couldn’t reach the shop.</b><span>{apiError}</span><button onClick={() => window.location.reload()}>Try again</button></div> : loading && products.length === 0 ? <div className="loading-grid">{Array.from({ length: 8 }, (_, index) => <div className="skeleton-card" key={index}><div/><span/><i/></div>)}</div> : activeCategory === "All" && !query.trim() ? <div className="aisle-rails">{railGroups.map(group => {
          const items = visibleProducts.filter(product => group.values.includes(product.category));
          if (!items.length) return null;
          const railId = `rail-${group.filter.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
          return <section className="rail-section" key={group.title}><div className="rail-heading"><h2>{group.title}</h2><button className="see-all" onClick={() => { setActiveCategory(group.filter); setQuery(""); document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" }); }}>see all</button></div><div className="rail-track-wrap"><div className="product-rail" id={railId}>{items.slice(0, 16).map(renderProductCard)}</div><button className="rail-next" aria-label={`Show more ${group.title}`} onClick={() => document.getElementById(railId)?.scrollBy({ left: 650, behavior: "smooth" })}>›</button></div></section>;
        })}</div> : visibleProducts.length === 0 ? <div className="empty-results"><span>🧺</span><b>Nothing on this shelf yet</b><p>Try another search or choose a different aisle.</p><button onClick={() => { setQuery(""); setActiveCategory("All"); }}>Browse everything</button></div> : <><div className="product-grid">{visibleProducts.map(renderProductCard)}</div><div className="catalog-footnote">Good things sourced close to home <span>✳</span> DashBasket picks fresh daily</div></>}
      </section>

      <div className="catalog-disclaimer">DashBasket demo · prices and stock are examples only. Delivery availability and fees depend on your location and order.</div>
    </main>

    <footer className="footer"><a className="logo footer-logo" href="#top"><span className="logo-mark">d<span>✳</span></span><span className="logo-word">dash<span>basket</span><small>good things, in a dash</small></span></a><p>Good things, grown close and brought closer.</p><div className="footer-links"><a href="#shop">Shop</a><a href="#top">About us</a><a href="#top">Help & support</a><a href="/admin">Store orders</a></div><span className="copyright">© 2026 DashBasket · Made for good days</span></footer>

    {cartOpen && <><button className="drawer-backdrop" aria-label="Close basket" onClick={() => setCartOpen(false)}/><aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="basket-heading"><div className="drawer-header"><div><span className="eyebrow">YOUR DASHBASKET ORDER</span><h2 id="basket-heading">{receipt ? "Order received!" : "Your basket"}</h2></div><button className="close-drawer" onClick={() => { setCartOpen(false); setReceipt(null); }} aria-label="Close basket">×</button></div>
      {receipt ? <div className="receipt"><span className="receipt-check">✓</span><span className="eyebrow">THANK YOU FOR SHOPPING LOCAL</span><h3>Your order is confirmed.</h3><p>Order <b>{receipt.code}</b> has been sent to the store for preparation.</p><div className="receipt-summary"><div><span>Order total</span><b>{money(receipt.total)}</b></div><div><span>Payment</span><b>Cash on delivery</b></div><div><span>Status</span><b className="status-pill">Order received</b></div></div><p className="payment-note">The store will confirm and prepare your order. Pay the delivery partner when your groceries arrive.</p><button className="checkout-button" onClick={() => { setCartOpen(false); setReceipt(null); }}>Back to shopping <span>↗</span></button></div> : <><div className="drawer-delivery"><span className="delivery-bolt">ϟ</span><div><b>{subtotal >= 199 ? "You’ve unlocked free delivery" : `Add ${money(Math.max(0, 199 - subtotal))} for free delivery`}</b><small>Delivery to your doorstep in about 15–20 min</small></div><span className="delivery-spark">✳</span></div>
      {cartLines.length === 0 ? <div className="empty-basket"><span className="empty-basket-illustration">🧺</span><h3>Your basket needs a little something</h3><p>Fresh finds, fridge staples, and more are waiting.</p><button onClick={() => { setCartOpen(false); document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" }); }}>Explore the shop <span>↗</span></button></div> : <><div className="cart-lines">{cartLines.map(({ product, quantity }) => <div className="cart-line" key={product.id}><div className="cart-line-image" style={{ background: product.color }}>{["Masala, Oil & More", "Snacks", "Drinks"].includes(product.category) ? <ProductPack product={product} compact/> : <img src={productPhoto(product)} alt=""/>}</div><div className="cart-line-info"><b>{product.name}</b><small>{product.unit} <span>·</span> {money(product.price)} each</small><strong>{money(product.price * quantity)}</strong></div><div className="quantity-control"><button type="button" onClick={() => updateQuantity(product.id, -1)} aria-label={`Remove one ${product.name}`}>−</button><span>{quantity}</span><button type="button" onClick={() => updateQuantity(product.id, 1)} disabled={quantity >= product.stock} aria-label={`Add one ${product.name}`}>+</button></div></div>)}</div><div className="basket-totals"><div><span>Item total</span><b>{money(subtotal)}</b></div>{savings > 0 && <div className="saving-line"><span>You saved</span><b>−{money(savings)}</b></div>}<div><span>Delivery fee</span><b>{deliveryFee ? money(deliveryFee) : <i>FREE</i>}</b></div><div className="grand-total"><span>To pay</span><b>{money(total)}</b></div></div><form className="checkout-form" onSubmit={placeOrder}><div className="checkout-title"><span className="eyebrow">LAST LITTLE STEP</span><h3>Where should we bring it?</h3></div><label>Full name<input name="name" autoComplete="name" minLength={2} maxLength={80} placeholder="Your name" required/></label><div className="form-row"><label>Phone number<input name="phone" type="tel" inputMode="tel" autoComplete="tel" pattern="[0-9+() -]{8,20}" placeholder="10-digit mobile" required/></label></div><label>Delivery address<textarea name="address" autoComplete="street-address" minLength={10} maxLength={400} placeholder="Flat / house, street, area and landmark" required/></label>{orderError && <p className="form-error" role="alert">{orderError}</p>}<button className="checkout-button" disabled={submitting}>{submitting ? "Placing your order…" : "Place delivery order"}<span>→</span></button><p className="checkout-disclaimer">No payment is collected in this demo. Order details are saved securely in the app database.</p></form></>}
      </>}
    </aside></>}
    {toast && <div className="toast-message" role="status">{toast}</div>}
  </>;
}

