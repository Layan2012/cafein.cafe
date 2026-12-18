import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PRODUCTS, formatPrice } from '../data/products';
import { useStore } from '../context/useStore';
import BrandLogo from './BrandLogo';

export default function Navbar() {
  const {
    cartCount,
    setIsCartOpen,
    searchQuery,
    setSearchQuery,
    setSelectedProduct,
  } = useStore();

  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setDropdownOpen(false);
    if (location.pathname !== '/shop') {
      navigate('/shop');
    }
  };

  const handleSelectSearchItem = (product) => {
    setDropdownOpen(false);
    setSelectedProduct(product);
  };

  const handleAboutClick = (e) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (location.pathname === '/shop') {
      const el = document.getElementById('about');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/shop#about');
    }
  };

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner">
        {/* Left: Search Bar & Cart beside each other */}
        <div className="nav-left" ref={searchRef}>
          <form className="nav-search-wrap" onSubmit={handleSearchSubmit}>
            <Search size={15} className="nav-search-icon" />
            <input
              type="text"
              className="nav-search-input"
              placeholder="Search coffee, cake..."
              aria-label="Search menu"
              value={searchQuery}
              onFocus={() => setDropdownOpen(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setDropdownOpen(true);
              }}
            />
            {searchQuery && (
              <button
                type="button"
                className="nav-search-clear"
                aria-label="Clear search"
                onClick={() => setSearchQuery('')}
              >
                <X size={14} />
              </button>
            )}
          </form>

          <button
            type="button"
            className="cart-btn"
            aria-label="Open cart"
            onClick={() => setIsCartOpen(true)}
          >
            <ShoppingBag size={16} />
            <span className="cart-btn-label">Cart</span>
            <span className="cart-badge">{cartCount}</span>
          </button>

          <AnimatePresence>
            {dropdownOpen && searchQuery.trim() && (
              <motion.div
                className="search-dropdown"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.18 }}
              >
                {searchResults.length > 0 ? (
                  searchResults.map((item) => (
                    <button
                      type="button"
                      key={item.id}
                      className="search-dropdown-item"
                      onClick={() => handleSelectSearchItem(item)}
                    >
                      <img src={item.image} alt={item.name} />
                      <div className="search-dropdown-meta">
                        <div className="search-dropdown-name">{item.name}</div>
                        <div className="search-dropdown-cat">{item.category}</div>
                      </div>
                      <span className="search-dropdown-price">
                        {formatPrice(item.price)}
                      </span>
                    </button>
                  ))
                ) : (
                  <div style={{ padding: '0.85rem', fontSize: '0.85rem', color: '#5f4b3e' }}>
                    No menu items matched &ldquo;{searchQuery}&rdquo;.
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Middle: Logo */}
        <Link to="/" className="nav-logo" aria-label="Cafein Home">
          <BrandLogo />
        </Link>

        {/* Right: Page Links */}
        <nav className="nav-links" aria-label="Main Navigation">
          <Link
            to="/"
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
          >
            Home
          </Link>
          <Link
            to="/shop"
            className={`nav-link ${
              location.pathname === '/shop' && location.hash !== '#about'
                ? 'active'
                : ''
            }`}
          >
            Shop
          </Link>
          <a
            href="/shop#about"
            onClick={handleAboutClick}
            className={`nav-link ${
              location.pathname === '/shop' && location.hash === '#about'
                ? 'active'
                : ''
            }`}
          >
            About
          </a>
          <Link
            to="/contact"
            className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`}
          >
            Contact
          </Link>
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label="Toggle navigation menu"
          onClick={() => setMobileMenuOpen((v) => !v)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="mobile-nav-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
          >
            <Link to="/" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
              Home
            </Link>
            <Link to="/shop" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
              Shop
            </Link>
            <a href="/shop#about" onClick={handleAboutClick} className="nav-link">
              About
            </a>
            <Link to="/contact" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
              Contact
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
