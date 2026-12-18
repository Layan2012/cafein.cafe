import { Link } from 'react-router-dom';
import BrandLogo from './BrandLogo';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <div className="footer-logo">
            <BrandLogo />
          </div>
          <p className="footer-tagline">
            Small-batch dark roast espresso, morning viennoiserie, and warm
            kitchen plates crafted daily in tones of cocoa, cream, and roasted
            bean.
          </p>
        </div>

        <div>
          <div className="footer-heading">Explore</div>
          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/shop">Shop &amp; Menu</Link>
            <Link to="/shop#about">About Us</Link>
            <Link to="/contact">Contact &amp; Feedback</Link>
            <Link to="/checkout">Checkout</Link>
          </div>
        </div>

        <div>
          <div className="footer-heading">Visit &amp; Hours</div>
          <div className="footer-links">
            <span>Al-Markazia St., New Damietta, Egypt</span>
            <span>Mon – Fri: 7:30 AM – 11:00 PM</span>
            <span>Sat – Sun: 8:30 AM – 12:00 AM</span>
            <span>Cafein.cafe.eg@gmail.com</span>
            <span>WhatsApp Orders: +20 115 353 2801</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>&copy; {CURRENT_YEAR} Cafein Café. All rights reserved.</span>
        <span>Black &bull; White &bull; Dark Brown &bull; Beige</span>
      </div>
    </footer>
  );
}
