
import { useEffect, useState } from "react";
import {
  Search,
  Heart,
  ShoppingBag,
  ChevronDown,
  Menu,
  X,
  Smartphone,
  Laptop,
  Headphones,
  Watch,
  Tablet,
  Cable,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import "./Header.css";

const shopCategories = [
  {
    id: "smartphones",
    name: "Smartphones",
    description: "Flagship devices. Exceptional cameras.",
    image:
      "https://images.unsplash.com/photo-1659631224008-d297b6cdda38?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85",
    icon: Smartphone,
    number: "01",
  },
  {
    id: "laptops",
    name: "Laptops",
    description: "Powerful machines. Limitless potential.",
    image: "/images/Laptops.jpeg",
    icon: Laptop,
    number: "02",
  },
  {
    id: "headphones",
    name: "Headphones",
    description: "Immersive sound. Engineered silence.",
    image: "/images/Headphone.jpg",
    icon: Headphones,
    number: "03",
  },
  {
    id: "watches",
    name: "Smartwatches",
    description: "Everything important, on your wrist.",
    image: "/images/Smartwatch.jpeg",
    icon: Watch,
    number: "04",
  },
  {
    id: "tablets",
    name: "Tablets",
    description: "Your creativity, without limits.",
    image: "/images/tablets.jpeg",
    icon: Tablet,
    number: "05",
  },
  {
    id: "accessories",
    name: "Accessories",
    description: "The details that complete your setup.",
    image: "/images/accessories.jpeg",
    icon: Cable,
    number: "06",
  },
];

export default function Header({ hidden = false }) {
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lightMode, setLightMode] = useState(false);
  const [previewIndex, setPreviewIndex] = useState(0);
  const [hoveredCategory, setHoveredCategory] = useState(null);

  const activeCategory = shopCategories[previewIndex];

  useEffect(() => {
    const strip = document.getElementById("trust-strip");
    if (!strip) return;

    const observer = new IntersectionObserver(
      ([entry]) => setLightMode(entry.isIntersecting),
      { threshold: 0.12 }
    );

    observer.observe(strip);

    return () => observer.disconnect();
  }, []);

  // Rotate promotional category images while the mega menu is open.
  useEffect(() => {
    if (!shopOpen || hoveredCategory !== null) return;

    const timer = window.setInterval(() => {
      setPreviewIndex((current) => (current + 1) % shopCategories.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, [shopOpen, hoveredCategory]);

  const closeMenus = () => {
    setShopOpen(false);
    setMobileOpen(false);
    setHoveredCategory(null);
  };

  return (
    <header
      className={`nexora-header ${
  window.location.pathname === "/" ? "home-header" : "page-light-header"
} ${hidden ? "header-hidden" : ""}`}
    >
      <div className="header-inner">
        <a href="/" className="brand" onClick={closeMenus}>
          <div className="brand-logo">
            <span>N</span>
          </div>
          <span className="brand-name">nexora</span>
        </a>

        <nav className="main-nav">
          <div
            className={`nav-dropdown ${shopOpen ? "dropdown-open" : ""}`}
            onMouseEnter={() => setShopOpen(true)}
            onMouseLeave={() => {
              setShopOpen(false);
              setHoveredCategory(null);
            }}
          >
            <button
              className={`nav-link ${shopOpen ? "active" : ""}`}
              onClick={() => setShopOpen((open) => !open)}
              aria-expanded={shopOpen}
              aria-haspopup="true"
            >
              Shop <ChevronDown size={15} />
            </button>

            <div className={`shop-menu ${shopOpen ? "show" : ""}`}>
              <div className="mega-menu-inner">
                <div className="mega-menu-left">
                  <div className="mega-menu-heading">
                    <span>EXPLORE NEXORA</span>
                    <h3>Shop by category</h3>
                    <p>Find the technology that moves you.</p>
                  </div>

                  <div
  className="mega-category-list"
  onMouseLeave={() => setHoveredCategory(null)}
>
                    {shopCategories.map((category, index) => {
                      const Icon = category.icon;

                      return (
                        <a
                          href={`/category/${category.id}`}
                          className={`mega-category ${
                            previewIndex === index ? "selected" : ""
                          }`}
                          key={category.id}
                          onMouseEnter={() => {
                            setPreviewIndex(index);
                            setHoveredCategory(index);
                          }}
                          onFocus={() => {
                            setPreviewIndex(index);
                            setHoveredCategory(index);
                          }}
                          onClick={closeMenus}
                        >
                          <span className="mega-category-icon">
                            <Icon size={19} strokeWidth={1.8} />
                          </span>

                          <span className="mega-category-text">
                            <strong>{category.name}</strong>
                            <small>{category.description}</small>
                          </span>

                          <ArrowUpRight
                            className="mega-category-arrow"
                            size={17}
                          />
                        </a>
                      );
                    })}
                  </div>

                  <a
                    href="/#departments"
                    className="mega-view-all"
                    onClick={closeMenus}
                  >
                    Explore all departments
                    <ArrowUpRight size={16} />
                  </a>
                </div>

                <div className="mega-menu-right">
                  <div className="mega-image-wrap" key={activeCategory.id}>
                    <img
                      src={activeCategory.image}
                      alt={activeCategory.name}
                    />

                    <div className="mega-image-overlay" />

                    <div className="mega-image-top">
                      <span>
                        <Sparkles size={13} />
                        THE NEXORA EDIT
                      </span>
                      <span>{activeCategory.number} / 06</span>
                    </div>

                    <div className="mega-image-content">
                      <span>DISCOVER THE COLLECTION</span>
                      <h3>{activeCategory.name}</h3>
                      <p>{activeCategory.description}</p>

                      <a
                        href={`/category/${activeCategory.id}`}
                        onClick={closeMenus}
                      >
                        Explore collection
                        <ArrowUpRight size={17} />
                      </a>
                    </div>
                  </div>

                  <div className="mega-image-pagination">
                    {shopCategories.map((category, index) => (
                      <button
                        key={category.id}
                        className={
                          previewIndex === index ? "active" : ""
                        }
                        onMouseEnter={() => {
                          setPreviewIndex(index);
                          setHoveredCategory(index);
                        }}
                        onClick={() => setPreviewIndex(index)}
                        aria-label={`Show ${category.name}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <a href="/#the-edit" className="nav-link">
            New In
          </a>

          <a href="/#categories" className="nav-link">
            PC Builder
          </a>

          <a href="/offers" className="nav-link">
            Offers
          </a>
        </nav>

        <div className="header-actions">
          <div className="search-box">
            <Search size={18} />
            <input placeholder="Search products..." />
          </div>

          <a
            href="/wishlist"
            className="icon-button"
            aria-label="Wishlist"
            title="Wishlist"
          >
            <Heart size={23} strokeWidth={1.9} />
          </a>

          <a
            href="/cart"
            className="icon-button"
            aria-label="Shopping cart"
            title="Cart"
          >
            <ShoppingBag size={23} strokeWidth={1.9} />
          </a>

          <a href="/signin" className="signin-button">
            Sign In
          </a>
        </div>

        <button
          className="mobile-toggle"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      {mobileOpen && (
        <div className="mobile-menu">
          <div className="mobile-shop-heading">SHOP BY CATEGORY</div>

          {shopCategories.map((category) => {
            const Icon = category.icon;

            return (
              <a
                href={`/category/${category.id}`}
                key={category.id}
                onClick={closeMenus}
              >
                <Icon size={18} />
                {category.name}
              </a>
            );
          })}

          <a href="/#the-edit" onClick={closeMenus}>New In</a>
          <a href="/#categories" onClick={closeMenus}>PC Builder</a>
          <a href="/offers" onClick={closeMenus}>Offers</a>
          <a href="/wishlist" onClick={closeMenus}>Wishlist</a>
          <a href="/cart" onClick={closeMenus}>Cart</a>
          <a href="/signin" onClick={closeMenus}>Sign In</a>
        </div>
      )}
    </header>
  );
}
