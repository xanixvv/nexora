import { ArrowUpRight, Instagram, Facebook, Youtube } from "lucide-react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="nexora-footer">
      <div className="footer-main">
        <div className="footer-brand-column">
          <a href="/" className="footer-brand">
            <span className="footer-brand-mark">N</span>
            <span>nexora</span>
          </a>

          <p className="footer-tagline">
            Technology worth keeping.
            <br />
            Experiences worth remembering.
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="Instagram"><Instagram size={18} /></a>
            <a href="#" aria-label="Facebook"><Facebook size={18} /></a>
            <a href="#" aria-label="YouTube"><Youtube size={18} /></a>
          </div>
        </div>

        <div className="footer-links-column">
          <h4>EXPLORE</h4>
          <a href="/#departments">All departments</a>
          <a href="/#the-edit">The Edit</a>
          <a href="/#spotlight">Spotlight</a>
          <a href="/offers">Special offers</a>
        </div>

        <div className="footer-links-column">
          <h4>DEPARTMENTS</h4>
          <a href="/category/smartphones">Smartphones</a>
          <a href="/category/laptops">Laptops</a>
          <a href="/category/headphones">Headphones</a>
          <a href="/category/watches">Smartwatches</a>
          <a href="/category/tablets">Tablets</a>
          <a href="/category/accessories">Accessories</a>
        </div>

        <div className="footer-links-column">
          <h4>YOUR NEXORA</h4>
          <a href="/signin">My account</a>
          <a href="/wishlist">Wishlist</a>
          <a href="/cart">Shopping bag</a>
          <a href="/offers">Offers</a>
        </div>

        <div className="footer-note-column">
          <span className="footer-note-kicker">THE NEXORA STANDARD</span>
          <h3>Less scrolling.<br /><em>More certainty.</em></h3>
          <p>Carefully curated technology, genuine products and a little more confidence in every purchase.</p>
          <a href="/#departments" className="footer-explore-link">
            Explore NEXORA <ArrowUpRight size={16} />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} NEXORA. ALL RIGHTS RESERVED.</span>
        <span>CURATED TECHNOLOGY. CONSIDERED DIFFERENTLY.</span>
        <a href="#top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          BACK TO TOP ↑
        </a>
      </div>
    </footer>
  );
}