import { useState, type FormEvent } from "react";

import {
  Heart,
  ShoppingBag,
  ArrowRight,
  MapPin,
  Phone,
  Mail,
  ArrowUp,
  Camera,
  MessageCircle,
  Play,
  Users,
  Tag,
  Copy,
} from "lucide-react";

import Header from "./components/Header";
import "./EmptyStatePages.css";


export function NexoraFooter() {
  const socials = [
    {
      label: "Instagram",
      href: "https://www.instagram.com/",
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="17.5" cy="6.8" r="1.1" fill="currentColor" />
        </svg>
      ),
    },
    {
      label: "X",
      href: "https://x.com/",
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.9 3H22l-6.8 7.8L23.2 21h-6.3L12 14.9 5.7 21H2.5l7.3-8.4L1.8 3h6.5l4.5 5.9L18.9 3Zm-1.1 16h1.7L7.3 4.9H5.5L17.8 19Z" fill="currentColor" />
        </svg>
      ),
    },
    {
      label: "YouTube",
      href: "https://www.youtube.com/",
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M21.6 7.2a2.9 2.9 0 0 0-2-2C17.9 4.7 12 4.7 12 4.7s-5.9 0-7.6.5a2.9 2.9 0 0 0-2 2A30 30 0 0 0 2 12a30 30 0 0 0 .4 4.8 2.9 2.9 0 0 0 2 2c1.7.5 7.6.5 7.6.5s5.9 0 7.6-.5a2.9 2.9 0 0 0 2-2A30 30 0 0 0 22 12a30 30 0 0 0-.4-4.8Z" fill="currentColor" />
          <path d="m10 15.5 5.2-3.5L10 8.5v7Z" fill="#080910" />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/",
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5.2 8.5H2V22h3.2V8.5ZM3.6 2a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM22 13.3c0-4.1-2.2-6-5.1-6a4.4 4.4 0 0 0-4 2.2V8.5H9.7V22h3.2v-6.7c0-1.8.3-3.6 2.6-3.6s2.3 2.1 2.3 3.7V22H21v-7.5c0-.4 0-.8-.1-1.2Z" fill="currentColor" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="nexora-footer">
      <div className="footer-main">

        {/* LEFT SIDE */}
        <div className="footer-left">
          <span className="footer-kicker">— THE DROP</span>

          <h2>One email a week.</h2>
          <p className="footer-script">Only when it's worth it.</p>

          <div className="footer-contact">
            <div className="footer-contact-item">
              <MapPin size={20} />
              <span>12, Tech Park Road, Bengaluru, India</span>
            </div>

            <div className="footer-contact-item">
              <Phone size={20} />
              <span>+91 98765 43210</span>
            </div>

            <div className="footer-contact-item">
              <Mail size={20} />
              <span>hello@nexora.example</span>
            </div>
          </div>

          <div className="footer-socials">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                title={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="footer-right">

          <form
            className="footer-email-form"
            onSubmit={(event: FormEvent<HTMLFormElement>) => {
              event.preventDefault();
              alert("Thanks for joining the Nexora list!");
              event.currentTarget.reset();
            }}
          >
            <input
              type="email"
              name="email"
              placeholder="Your email address"
              aria-label="Your email address"
              required
            />

            <button type="submit" aria-label="Subscribe">
              <ArrowRight size={21} />
            </button>
          </form>

          <div className="footer-link-columns">

            <div className="footer-link-column">
              <h3>Shop</h3>
              <a href="/category/smartphones">Smartphones</a>
              <a href="/category/laptops">Laptops</a>
              <a href="/category/headphones">Headphones</a>
              <a href="/category/watches">Smartwatches</a>
              <a href="/category/tablets">Tablets</a>
              <a href="/category/accessories">Accessories</a>
            </div>

            <div className="footer-link-column">
              <h3>Account</h3>
              <a href="/profile">Profile</a>
              <a href="/orders">Orders</a>
              <a href="/wishlist">Wishlist</a>
              <a href="/cart">Cart</a>
              <a href="/signin">Sign In</a>
              <a href="/signup">Create Account</a>
            </div>

            <div className="footer-link-column">
              <h3>Company</h3>
              <a href="/about">About</a>
              <a href="/contact">Contact</a>
              <a href="/faq">FAQ</a>
              <a href="/offers">Offers</a>
            </div>

          </div>
        </div>
      </div>

      {/* CENTRED WORDMARK */}
      <div className="footer-wordmark-area">
        <div className="footer-wordmark">nexora</div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Nexora. All rights reserved.</span>
        <span>Technology, considered.</span>
      </div>

      <button
        className="footer-back-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        Back to top <ArrowUp size={13} />
      </button>
    </footer>
  );
}


type EmptyStateLayoutProps = {
  type: "wishlist" | "cart";
};

function EmptyStateLayout({ type }: EmptyStateLayoutProps) {
  const isWishlist = type === "wishlist";

  return (
    <div className="empty-page">
      <Header hidden={false} />

      <main className="empty-state-main">
        <div className="empty-state-content">
          <div className="empty-state-icon">
            {isWishlist ? (
              <Heart size={43} strokeWidth={1.35} />
            ) : (
              <ShoppingBag size={43} strokeWidth={1.35} />
            )}
          </div>

          <h1>
            {isWishlist
              ? "Sign in to view your wishlist"
              : "Your cart is empty"}
          </h1>

          <p>
            {isWishlist
              ? "Save your favourite devices and access them anywhere."
              : "Explore our wide range of premium electronics and find the gear that powers your world."}
          </p>

          {isWishlist ? (
            <a className="empty-primary-button wishlist-signin" href="/signin">
              Sign In
            </a>
          ) : (
            <a className="empty-primary-button cart-explore" href="/#departments">
              Explore catalogue <ArrowRight size={19} />
            </a>
          )}
        </div>
      </main>

      <NexoraFooter />
    </div>
  );
}

export function WishlistPage() {
  return <EmptyStateLayout type="wishlist" />;
}

export function CartPage() {
  return <EmptyStateLayout type="cart" />;
}


export function SignInPage() {
  return (
    <div className="empty-page signin-page">
      <Header hidden={false} />

      <main className="signin-main">
        <div className="signin-card">

          <div className="signin-logo">
            N
          </div>

          <h1>Welcome back</h1>

          <p className="signin-subtitle">
            Sign in to your NEXORA Account
          </p>

          <form
            className="signin-form"
            onSubmit={(event: FormEvent<HTMLFormElement>) => {
              event.preventDefault();
              alert("Sign-in authentication will be connected soon.");
            }}
          >
            <label htmlFor="signin-email">Email address</label>
            <input
              id="signin-email"
              type="email"
              placeholder="Enter your email address"
              autoComplete="email"
              required
            />

            <div className="signin-password-heading">
              <label htmlFor="signin-password">Password</label>
              <a href="/forgot-password">Forgot password?</a>
            </div>

            <input
              id="signin-password"
              type="password"
              placeholder="Enter your password"
              autoComplete="current-password"
              required
            />

            <button className="signin-submit" type="submit">
              Sign In
            </button>
          </form>

          <div className="signin-divider">
            <span />
            <span />
          </div>

          <p className="signin-create">
            Don't have an account?
            <a href="/signup">Create an account</a>
          </p>

        </div>
      </main>

      <NexoraFooter />
    </div>
  );
}

export function OffersPage() {
  const [copiedCode, setCopiedCode] = useState("");

  const copyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      window.setTimeout(() => setCopiedCode(""), 1800);
    } catch {
      const field = document.createElement("textarea");
      field.value = code;
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
      setCopiedCode(code);
      window.setTimeout(() => setCopiedCode(""), 1800);
    }
  };

  const offers = [
    {
      title: "NEXORA Launch special",
      description: "Get 10% off on your first order",
      minimum: "Minimum order: ₹5,000",
      code: "NEXORA10",
    },
    {
      title: "Flat ₹2,000 off",
      description: "Get flat ₹2,000 off on orders above ₹50,000.",
      minimum: "Minimum order: ₹50,000",
      code: "FLAT2000",
    },
  ];

  return (
    <div className="empty-page offers-page">
      <Header hidden={false} />

      <main className="offers-main">
        <div className="offers-heading">
          <span className="section-kicker">EXCLUSIVE SAVINGS</span>
          <h1>Deals &amp; Promotions</h1>
          <p>
            Unlock promotional codes and store discounts on premium
            electronics.
          </p>
        </div>

        <div className="offers-grid">
          {offers.map((offer) => (
            <article className="offer-card" key={offer.code}>
              <div className="offer-badge">
                <Tag size={14} strokeWidth={2} />
                <span>Special offer</span>
              </div>

              <h2>{offer.title}</h2>

              <p className="offer-description">
                {offer.description}
              </p>

              <p className="offer-minimum">{offer.minimum}</p>

              <div className="offer-card-divider" />

              <div className="offer-code-row">
                <div className="offer-code">
                  {offer.code}
                </div>

                <button
                  type="button"
                  className="offer-copy-button"
                  onClick={() => copyCode(offer.code)}
                >
                  {copiedCode === offer.code ? (
                    "Copied!"
                  ) : (
                    <>
                      Copy code <Copy size={15} />
                    </>
                  )}
                </button>
              </div>
            </article>
          ))}
        </div>
      </main>

      <NexoraFooter />
    </div>
  );
}
