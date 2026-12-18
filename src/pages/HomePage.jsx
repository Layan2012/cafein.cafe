import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <motion.section
      className="home-hero"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
    >
      {/* Splattered coffee beans on both left and right sides */}
      <motion.img
        src="/images/coffee-beans.png"
        alt=""
        aria-hidden="true"
        className="beans-splatter beans-left"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.img
        src="/images/coffee-beans.png"
        alt=""
        aria-hidden="true"
        className="beans-splatter beans-left-bottom"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.0, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.img
        src="/images/coffee-beans.png"
        alt=""
        aria-hidden="true"
        className="beans-splatter beans-right"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.img
        src="/images/coffee-beans.png"
        alt=""
        aria-hidden="true"
        className="beans-splatter beans-right-bottom"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.0, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      />

      <div className="hero-stage">
        {/* Transparent Cake Slice on the left overlaying the big headline */}
        <div className="hero-overlay-cake">
          <motion.img
            src="/images/hero-cake.png"
            alt="Chocolate Caramel Layer Cake Slice"
            initial={{ opacity: 0, x: -60, rotate: -6 }}
            animate={{
              opacity: 1,
              x: 0,
              rotate: 0,
              y: [0, -12, 0],
            }}
            transition={{
              opacity: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
              x: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
              rotate: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
              y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
            }}
          />
        </div>

        {/* Center Hero Typography + CTA Button between cake slice and iced coffee */}
        <div className="hero-center-copy">
          <motion.span
            className="hero-kicker"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            Specialty Roastery &amp; Patisserie
          </motion.span>

          <motion.div
            className="hero-logo-wrap"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            <BrandLogo className="hero-logo-mark" />
          </motion.div>

          <motion.h1
            className="hero-headline"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            DARK ROAST &amp; <em>WARM CRÈME</em>
          </motion.h1>

          <motion.p
            className="hero-subtext"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
          >
            Small-batch espresso, warm artisan breakfasts, and decadent layer
            cakes crafted fresh every morning.
          </motion.p>

          <motion.button
            type="button"
            className="hero-cta-btn"
            onClick={() => navigate('/shop')}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Explore Menu &amp; Story <ArrowRight size={18} />
          </motion.button>
        </div>

        {/* Transparent Iced Coffee Plastic Cup on the right overlaying the big headline */}
        <div className="hero-overlay-coffee">
          <motion.img
            src="/images/hero-iced-coffee.png"
            alt="Iced Caramel Latte in Clear Cafe Cup"
            initial={{ opacity: 0, x: 60, rotate: 6 }}
            animate={{
              opacity: 1,
              x: 0,
              rotate: 0,
              y: [0, 12, 0],
            }}
            transition={{
              opacity: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
              x: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
              rotate: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
              y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
            }}
          />
        </div>
      </div>
    </motion.section>
  );
}
