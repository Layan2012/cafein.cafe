import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/useStore';
import { formatPrice } from '../data/products';

function ProductModalContent({ product, onClose, onAdd }) {
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const handleOrder = () => {
    onAdd(product, quantity);
    setJustAdded(true);
    setTimeout(() => {
      onClose();
    }, 550);
  };

  return (
    <motion.div
      className="product-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      initial={{ opacity: 0, scale: 0.94, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 12 }}
      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        className="modal-close-btn"
        aria-label="Close product details"
        onClick={onClose}
      >
        <X size={18} />
      </button>

      <div className="modal-img-box">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="modal-body">
        <span className="modal-cat">{product.category}</span>
        <h2 id="modal-product-title" className="modal-title">
          {product.name}
        </h2>
        <div className="modal-price">{formatPrice(product.price)}</div>

        <p className="modal-desc">{product.longDesc}</p>

        <div className="modal-ingredients-label">Ingredients</div>
        <div className="modal-ingredients">
          {product.ingredients.map((ing) => (
            <span key={ing} className="ingredient-chip">
              {ing}
            </span>
          ))}
        </div>

        <div className="modal-actions">
          <div className="qty-control">
            <button
              type="button"
              className="qty-btn"
              aria-label="Decrease quantity"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            >
              <Minus size={15} />
            </button>
            <span className="qty-val">{quantity}</span>
            <button
              type="button"
              className="qty-btn"
              aria-label="Increase quantity"
              onClick={() => setQuantity((q) => q + 1)}
            >
              <Plus size={15} />
            </button>
          </div>

          <button type="button" className="modal-order-btn" onClick={handleOrder}>
            {justAdded ? (
              <>
                <Check size={17} /> Added to Cart
              </>
            ) : (
              <>
                <ShoppingBag size={17} /> Order &bull;{' '}
                {formatPrice(product.price * quantity)}
              </>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProductModal() {
  const { selectedProduct, setSelectedProduct, addToCart } = useStore();

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProduct(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setSelectedProduct]);

  return (
    <AnimatePresence>
      {selectedProduct && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={() => setSelectedProduct(null)}
        >
          <ProductModalContent
            key={selectedProduct.id}
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAdd={addToCart}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
