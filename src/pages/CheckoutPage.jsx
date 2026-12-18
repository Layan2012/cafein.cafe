import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, ExternalLink, MessageCircle, Minus, Plus, X } from 'lucide-react';
import { useStore } from '../context/useStore';
import { formatPrice } from '../data/products';

const WHATSAPP_NUMBER = '201153532801';

export default function CheckoutPage() {
  const { cart, cartSubtotal, updateQuantity, removeFromCart, clearCart } = useStore();

  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [sentUrl, setSentUrl] = useState('');

  const buildWhatsAppMessage = () => {
    const lines = [
      '*New Order — Cafein Café*',
      '',
      `*Name:* ${name.trim()}`,
      `*Location:* ${location.trim()}`,
    ];

    if (notes.trim()) {
      lines.push(`*Notes:* ${notes.trim()}`);
    }

    lines.push('', '*Order Items:*');
    cart.forEach((item) => {
      lines.push(
        `• ${item.quantity}x ${item.name} — ${formatPrice(item.price * item.quantity)}`
      );
    });
    lines.push('', `*Total:* ${formatPrice(cartSubtotal)}`);

    return lines.join('\n');
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setError('');

    if (cart.length === 0) {
      setError('Your cart is empty. Please add items before ordering.');
      return;
    }
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!location.trim()) {
      setError('Please enter your delivery location.');
      return;
    }

    const message = buildWhatsAppMessage();
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    setSentUrl(waUrl);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    clearCart();
  };

  return (
    <motion.section
      className="checkout-page"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div style={{ marginBottom: '1.25rem' }}>
        <Link
          to="/shop"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            fontSize: '0.9rem',
            fontWeight: 600,
            color: 'var(--dark-brown)',
          }}
        >
          <ArrowLeft size={16} /> Back to Menu
        </Link>
      </div>

      <div className="checkout-card">
        <p className="section-eyebrow">Complete Your Order</p>
        <h1 className="section-title" style={{ marginBottom: '0.4rem' }}>
          Checkout
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          Enter your delivery details below. Clicking Order opens WhatsApp with
          your complete order ready to send.
        </p>

        {sentUrl ? (
          <motion.div
            className="order-sent-box"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <CheckCircle2
              size={40}
              style={{ margin: '0 auto 0.7rem', color: 'var(--dark-brown)' }}
            />
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.6rem',
                marginBottom: '0.5rem',
              }}
            >
              Order Ready on WhatsApp
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              Your order details have been prepared for{' '}
              <strong>+{WHATSAPP_NUMBER}</strong>. If WhatsApp didn&rsquo;t open
              automatically, tap the button below.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.85rem' }}>
              <a
                href={sentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="product-order-btn"
                style={{ padding: '0.75rem 1.4rem' }}
              >
                <ExternalLink size={16} /> Open WhatsApp Order
              </a>
              <Link
                to="/shop"
                className="category-btn"
                style={{ padding: '0.75rem 1.4rem' }}
              >
                Back to Shop
              </Link>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handlePlaceOrder}>
            <div className="checkout-grid">
              {/* Left Column: Customer Info */}
              <div>
                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.25rem',
                    marginBottom: '1rem',
                    color: 'var(--black)',
                  }}
                >
                  Order Information
                </h2>

                <div className="form-group">
                  <label htmlFor="checkout-name">Name *</label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    className="form-input"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="checkout-location">Location *</label>
                  <input
                    id="checkout-location"
                    type="text"
                    required
                    className="form-input"
                    placeholder="e.g. Al-Markazia, First District, building & floor"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="checkout-notes">Notes (optional)</label>
                  <textarea
                    id="checkout-notes"
                    rows={3}
                    className="form-textarea"
                    placeholder="Extra ice, less sugar, gate code..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>
              </div>

              {/* Right Column: Added Products with +, -, and x remove */}
              <div>
                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.25rem',
                    marginBottom: '1rem',
                    color: 'var(--black)',
                  }}
                >
                  Your Items
                </h2>

                {cart.length === 0 ? (
                  <div className="checkout-items-box" style={{ textAlign: 'center', padding: '2rem' }}>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '0.8rem' }}>
                      No items in your cart yet.
                    </p>
                    <Link to="/shop" className="product-order-btn" style={{ margin: '0 auto' }}>
                      Explore Menu
                    </Link>
                  </div>
                ) : (
                  <div className="checkout-items-box">
                    {cart.map((item) => (
                      <div key={item.id} className="checkout-item-line">
                        <div className="checkout-item-meta">
                          <div className="checkout-item-title">{item.name}</div>
                          <div className="checkout-item-unit">
                            {formatPrice(item.price)} each &bull;{' '}
                            <strong>
                              {formatPrice(item.price * item.quantity)}
                            </strong>
                          </div>
                        </div>

                        <div className="checkout-item-actions">
                          <button
                            type="button"
                            className="cart-mini-btn"
                            aria-label={`Decrease ${item.name} quantity`}
                            onClick={() => updateQuantity(item.id, -1)}
                          >
                            <Minus size={13} />
                          </button>
                          <span style={{ minWidth: 20, textAlign: 'center', fontWeight: 700, fontSize: '0.9rem' }}>
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            className="cart-mini-btn"
                            aria-label={`Increase ${item.name} quantity`}
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            <Plus size={13} />
                          </button>
                          <button
                            type="button"
                            className="cart-remove-x"
                            aria-label={`Remove ${item.name}`}
                            title="Remove item"
                            onClick={() => removeFromCart(item.id)}
                          >
                            <X size={16} />
                          </button>
                        </div>
                      </div>
                    ))}

                    <div className="checkout-total-bar">
                      <span>Total</span>
                      <span>{formatPrice(cartSubtotal)}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="checkout-submit-wrap">
              {error && <div className="form-error">{error}</div>}
              <button
                type="submit"
                className="whatsapp-order-btn"
                disabled={cart.length === 0}
              >
                <MessageCircle size={19} /> Order via WhatsApp
              </button>
            </div>
          </form>
        )}
      </div>
    </motion.section>
  );
}
