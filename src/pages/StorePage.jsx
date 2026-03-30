import { useState, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { showToast } from '../store/uiSlice';

/* ── Product catalogue ── */
const PRODUCTS = [
  {
    id: 1,
    name: 'Resistance Bands Pro',
    category: 'Accessories',
    price: 24.99,
    tag: 'Best Seller',
    tagColor: 'ta',
    rating: 4.8,
    reviews: 312,
    desc: '5-level resistance set for full-body workouts. Anti-snap latex, non-slip handles.',
    emoji: '🔴',
    color: 'var(--accent)',
  },
  {
    id: 2,
    name: 'Hex Dumbbells Pair',
    category: 'Equipment',
    price: 79.99,
    tag: 'Heavy Duty',
    tagColor: 'to',
    rating: 4.9,
    reviews: 218,
    desc: 'Cast-iron hex dumbbells with rubber coating. Available in 5 kg–20 kg pairs.',
    emoji: '🏋️',
    color: 'var(--orange)',
  },
  {
    id: 3,
    name: 'Deep Tissue Foam Roller',
    category: 'Recovery',
    price: 34.99,
    tag: 'Recovery',
    tagColor: 'tg',
    rating: 4.7,
    reviews: 176,
    desc: 'High-density EVA foam roller for myofascial release and muscle recovery.',
    emoji: '⚫',
    color: 'var(--teal)',
  },
  {
    id: 4,
    name: 'Pure Whey Protein',
    category: 'Nutrition',
    price: 54.99,
    tag: 'Top Pick',
    tagColor: 'ta',
    rating: 4.9,
    reviews: 541,
    desc: '2 kg premium whey concentrate. 25g protein per serving, 6 delicious flavours.',
    emoji: '🥛',
    color: 'var(--accent)',
  },
  {
    id: 5,
    name: 'Grip Training Gloves',
    category: 'Accessories',
    price: 19.99,
    tag: 'New',
    tagColor: 'tb',
    rating: 4.6,
    reviews: 89,
    desc: 'Genuine leather palm, mesh back, wrist wrap support. One size fits most.',
    emoji: '🥊',
    color: 'var(--blue)',
  },
  {
    id: 6,
    name: 'GrindShaker 750ml',
    category: 'Accessories',
    price: 14.99,
    tag: 'Limited',
    tagColor: 'tp',
    rating: 4.8,
    reviews: 205,
    desc: 'Double-wall insulated stainless shaker. Leak-proof lid, wire whisk ball.',
    emoji: '🥤',
    color: 'var(--purple)',
  },
  {
    id: 7,
    name: 'Lifting Belt — Lever',
    category: 'Equipment',
    price: 89.99,
    tag: 'Pro Grade',
    tagColor: 'to',
    rating: 4.9,
    reviews: 134,
    desc: '10 mm genuine leather, full velvet lining, quick-release lever buckle.',
    emoji: '🏆',
    color: 'var(--orange)',
  },
  {
    id: 8,
    name: 'Jump Rope Speed',
    category: 'Cardio',
    price: 12.99,
    tag: 'Cardio',
    tagColor: 'tg',
    rating: 4.5,
    reviews: 267,
    desc: 'Adjustable steel cable rope, ball-bearing handles, burns 1000 cal/hr.',
    emoji: '🪢',
    color: 'var(--teal)',
  },
];

const CATEGORIES = ['All', 'Equipment', 'Accessories', 'Nutrition', 'Recovery', 'Cardio'];

function StarRating({ rating }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <span className="store-stars">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={`store-star ${i < full ? 'filled' : i === full && half ? 'half' : ''}`}>★</span>
      ))}
    </span>
  );
}

export default function StorePage() {
  const dispatch = useDispatch();
  const [cart, setCart] = useState({}); // { id: qty }
  const [cartOpen, setCartOpen] = useState(false);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [processing, setProcessing] = useState(false);

  /* Derived */
  const filtered = PRODUCTS.filter(p => {
    const matchCat = filter === 'All' || p.category === filter;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const cartItems = Object.entries(cart)
    .map(([id, qty]) => ({ ...PRODUCTS.find(p => p.id === +id), qty }))
    .filter(Boolean);

  const cartCount = Object.values(cart).reduce((s, q) => s + q, 0);
  const cartTotal = cartItems.reduce((s, { price, qty }) => s + price * qty, 0);

  /* Handlers */
  const addToCart = useCallback((id) => {
    setCart(c => ({ ...c, [id]: (c[id] || 0) + 1 }));
    dispatch(showToast('Added to cart 🛒'));
  }, [dispatch]);

  const changeQty = (id, delta) => {
    setCart(c => {
      const next = (c[id] || 0) + delta;
      if (next <= 0) {
        const { [id]: _, ...rest } = c;
        return rest;
      }
      return { ...c, [id]: next };
    });
  };

  const handleOrder = async () => {
    setProcessing(true);
    await new Promise(r => setTimeout(r, 1600));
    setProcessing(false);
    setCart({});
    setCartOpen(false);
    setOrderPlaced(true);
    dispatch(showToast('Order placed! 🎉 Keep grinding!'));
  };

  return (
    <div className="page" id="page-store">
      {/* ── Header ── */}
      <div className="store-hero">
        <div className="store-hero-inner">
          <div className="store-hero-text">
            <p className="store-hero-eyebrow">GRIND STORE</p>
            <h1 className="store-hero-title">Gear Up.<br />Level Up.</h1>
            <p className="store-hero-sub">Premium gear for serious athletes. Fast delivery.</p>
          </div>
          <div className="store-hero-badge">
            <span className="store-hero-badge-num">8</span>
            <span className="store-hero-badge-lbl">Products</span>
          </div>
        </div>
      </div>

      {/* ── Controls bar ── */}
      <div className="store-controls">
        <div className="store-search-wrap">
          <svg className="store-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            className="store-search"
            type="text"
            placeholder="Search products…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            id="store-search-input"
          />
        </div>

        <button
          className="store-cart-btn"
          onClick={() => setCartOpen(true)}
          id="store-open-cart"
          aria-label="Open cart"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
          {cartCount > 0 && <span className="store-cart-badge">{cartCount}</span>}
        </button>
      </div>

      {/* ── Category filter chips ── */}
      <div className="store-cats">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`store-cat-chip${filter === cat ? ' active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ── Product grid ── */}
      {filtered.length === 0 ? (
        <div className="store-empty">
          <span>🔍</span>
          <p>No products match your search.</p>
        </div>
      ) : (
        <div className="store-grid">
          {filtered.map(product => (
            <article key={product.id} className="store-product-card">
              {/* Product image placeholder with emoji */}
              <div className="store-product-img" style={{ '--prod-color': product.color }}>
                <span className="store-product-emoji">{product.emoji}</span>
                <div className="store-product-img-glow" />
              </div>

              <div className="store-product-body">
                <div className="store-product-top">
                  <span className={`tag ${product.tagColor}`}>{product.tag}</span>
                  <span className="store-product-cat">{product.category}</span>
                </div>

                <h3 className="store-product-name">{product.name}</h3>
                <p className="store-product-desc">{product.desc}</p>

                <div className="store-product-rating">
                  <StarRating rating={product.rating} />
                  <span className="store-reviews">({product.reviews})</span>
                </div>

                <div className="store-product-footer">
                  <span className="store-price">
                    ${product.price.toFixed(2)}
                  </span>
                  {cart[product.id] ? (
                    <div className="store-qty-ctrl">
                      <button onClick={() => changeQty(product.id, -1)} className="store-qty-btn" aria-label="Decrease">−</button>
                      <span className="store-qty-num">{cart[product.id]}</span>
                      <button onClick={() => changeQty(product.id, +1)} className="store-qty-btn" aria-label="Increase">+</button>
                    </div>
                  ) : (
                    <button
                      className="store-add-btn"
                      onClick={() => addToCart(product.id)}
                      id={`add-to-cart-${product.id}`}
                    >
                      Add
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* ── Cart Drawer ── */}
      {cartOpen && (
        <div className="store-overlay" onClick={() => setCartOpen(false)} />
      )}
      <aside className={`store-cart-drawer${cartOpen ? ' open' : ''}`}>
        <div className="store-cart-header">
          <h2 className="store-cart-title">Your Cart</h2>
          <button className="store-cart-close" onClick={() => setCartOpen(false)} id="store-close-cart">✕</button>
        </div>

        {cartItems.length === 0 ? (
          <div className="store-cart-empty">
            <span>🛒</span>
            <p>Your cart is empty</p>
            <button className="store-cart-shop-btn" onClick={() => setCartOpen(false)}>Keep Shopping</button>
          </div>
        ) : (
          <>
            <div className="store-cart-items">
              {cartItems.map(item => (
                <div key={item.id} className="store-cart-item">
                  <div className="store-cart-item-img" style={{ background: `linear-gradient(135deg, ${item.color}22, transparent)` }}>
                    <span>{item.emoji}</span>
                  </div>
                  <div className="store-cart-item-info">
                    <p className="store-cart-item-name">{item.name}</p>
                    <p className="store-cart-item-price">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="store-qty-ctrl sm">
                    <button onClick={() => changeQty(item.id, -1)} className="store-qty-btn" aria-label="Decrease">−</button>
                    <span className="store-qty-num">{item.qty}</span>
                    <button onClick={() => changeQty(item.id, +1)} className="store-qty-btn" aria-label="Increase">+</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="store-cart-footer">
              <div className="store-cart-summary">
                <span>Subtotal ({cartCount} item{cartCount !== 1 ? 's' : ''})</span>
                <span className="store-cart-total">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="store-cart-summary">
                <span>Shipping</span>
                <span className="store-free">FREE</span>
              </div>
              <div className="store-cart-divider" />
              <div className="store-cart-summary bold">
                <span>Total</span>
                <span className="store-cart-total accent">${cartTotal.toFixed(2)}</span>
              </div>
              <button
                className={`store-order-btn${processing ? ' loading' : ''}`}
                onClick={handleOrder}
                disabled={processing}
                id="store-place-order"
              >
                {processing ? (
                  <span className="auth-spinner-row">
                    <span className="auth-dot" /><span className="auth-dot" /><span className="auth-dot" />
                  </span>
                ) : (
                  <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    Place Order
                  </>
                )}
              </button>
            </div>
          </>
        )}
      </aside>

      {/* ── Order Success Modal ── */}
      {orderPlaced && (
        <div className="store-success-overlay" onClick={() => setOrderPlaced(false)}>
          <div className="store-success-modal" onClick={e => e.stopPropagation()}>
            <div className="store-success-icon">🎉</div>
            <h2 className="store-success-title">Order Placed!</h2>
            <p className="store-success-sub">
              Your gear is on its way. Keep grinding while we deliver!
            </p>
            <div className="store-success-details">
              <div className="store-success-row">
                <span>Estimated Delivery</span>
                <span>3–5 business days</span>
              </div>
              <div className="store-success-row">
                <span>Tracking</span>
                <span className="accent">GRD-{Math.floor(Math.random() * 9000) + 1000}</span>
              </div>
            </div>
            <button
              className="store-success-btn"
              onClick={() => setOrderPlaced(false)}
              id="store-success-close"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
