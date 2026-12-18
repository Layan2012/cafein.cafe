import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Plus } from 'lucide-react';
import { CATEGORIES, PRODUCTS, formatPrice } from '../data/products';
import { useStore } from '../context/useStore';

export default function ShopPage() {
  const { addToCart, searchQuery, setSearchQuery, setSelectedProduct } = useStore();
  const [activeCategory, setActiveCategory] = useState('All');
  const [addedIds, setAddedIds] = useState({});
  const location = useLocation();

  useEffect(() => {
    if (location.hash === '#about') {
      const timer = setTimeout(() => {
        const el = document.getElementById('about');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location.hash]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((item) => {
      const matchesCat =
        activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleQuickOrder = (e, product) => {
    e.stopPropagation();
    addToCart(product, 1);
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 950);
  };

  return (
    <motion.div
      className="shop-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Intro paragraph about website & cafe */}
      <section className="shop-intro">
        <motion.p
          className="section-eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          Cafein Kitchen &amp; Roastery
        </motion.p>
        <motion.h1
          className="section-title"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          Curated Daily Menu
        </motion.h1>
        <motion.p
          className="shop-intro-text"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14 }}
        >
          Welcome to Cafein — an intimate café born from a love for
          velvety dark-roast espresso, flaky butter pastries, and slow morning
          plates. Browse our signature cakes, warm breakfasts, and specialty
          drinks crafted to order.
        </motion.p>
      </section>

      {/* Category Filter Buttons */}
      <div className="category-bar" role="tablist" aria-label="Menu Categories">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={activeCategory === cat}
            className={`category-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {searchQuery.trim() && (
        <div className="search-active-banner">
          <span>
            Showing results for <strong>&ldquo;{searchQuery}&rdquo;</strong> (
            {filteredProducts.length})
          </span>
          <button
            type="button"
            className="search-reset-btn"
            onClick={() => setSearchQuery('')}
          >
            Clear search
          </button>
        </div>
      )}

      {/* Products Grid */}
      <motion.section className="products-grid" layout>
        <AnimatePresence mode="popLayout">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => {
              const isAdded = Boolean(addedIds[product.id]);
              return (
                <motion.article
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="product-card"
                  onClick={() => setSelectedProduct(product)}
                >
                  <div className="product-img-wrap">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />
                    <span className="product-cat-pill">{product.category}</span>
                  </div>

                  <div className="product-body">
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-desc">{product.shortDesc}</p>

                    <div className="product-footer">
                      <span className="product-price">
                        {formatPrice(product.price)}
                      </span>
                      <button
                        type="button"
                        className={`product-order-btn ${isAdded ? 'added' : ''}`}
                        onClick={(e) => handleQuickOrder(e, product)}
                      >
                        {isAdded ? (
                          <>
                            <Check size={15} /> Added
                          </>
                        ) : (
                          <>
                            <Plus size={15} /> Order
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })
          ) : (
            <div className="empty-products">
              <p>No items match your current filter. Try another category or clear your search.</p>
            </div>
          )}
        </AnimatePresence>
      </motion.section>

      {/* About Section — Photo on the right taking half with blurry left fade into dark background */}
      <section id="about" className="about-section">
        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="about-eyebrow">Our Story</span>
          <h2 className="about-heading">
            Slow Mornings, Deep Roasts &amp; Warm Hospitality
          </h2>
          <p className="about-text">
            Founded with a single copper roaster and a pastry counter, Cafein
            celebrates the timeless harmony between bold dark coffee and
            delicate sweet cream. Every bean is roasted in small weekly batches
            to bring out notes of toasted cacao, caramel, and hazelnut.
          </p>
          <p className="about-text">
            From sunrise sourdough tartines and golden croissants to late-night
            iced lattes and burnt Basque cheesecake, every plate and cup is
            crafted without shortcuts for unhurried moments.
          </p>

          <div className="about-stats">
            <div>
              <div className="about-stat-val">100%</div>
              <div className="about-stat-label">Single-Origin Arabica</div>
            </div>
            <div>
              <div className="about-stat-val">5:30 AM</div>
              <div className="about-stat-label">Fresh Bake Daily</div>
            </div>
            <div>
              <div className="about-stat-val">30+</div>
              <div className="about-stat-label">Signature Creations</div>
            </div>
          </div>
        </motion.div>

        <div className="about-media">
          <img
            src="/images/about-cafe.jpg"
            alt="Cafein Espresso Bar Interior"
            className="about-photo"
          />
        </div>
      </section>
    </motion.div>
  );
}
