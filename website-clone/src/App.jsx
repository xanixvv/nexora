import { useEffect, useRef, useState } from "react";
import { ArrowRight, Navigation } from "lucide-react";
import Header from "./components/Header";
import "./App.css";
import {
  WishlistPage,
  CartPage,
  SignInPage,
  OffersPage
} from "./EmptyStatePages";
import Footer from "./components/Footer";

const CATEGORY_DURATION = 10000;

const categories = [
  {
    id: "smartphones",
    number: "01",
    name: "Smartphones",
    button: "Shop smartphones",
    accent: "#9565F5",
    title: <>Pocket-sized <em>flagships.</em></>,
    description: "Flagship cameras, titanium frames, all-day silicon.",
    image: "https://images.unsplash.com/photo-1659631224008-d297b6cdda38?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85",
  },
  {
    id: "laptops",
    number: "02",
    name: "Laptops",
    button: "Shop laptops",
    accent: "#4389FF",
    title: <>Silicon that <em>thinks</em> faster.</>,
    description: "Workstation power that still fits in a backpack.",
    image: "/images/Laptops.jpeg",
  },
  {
    id: "headphones",
    number: "03",
    name: "Headphones",
    button: "Shop headphones",
    accent: "#E9C65B",
    title: <>Silence, <em>engineered.</em></>,
    description: "Quiet when you want it. Detail when you need it.",
    image: "/images/Headphone.jpg",
  },
  {
    id: "watches",
    number: "04",
    name: "Smartwatches",
    button: "Shop smartwatches",
    accent: "#55C98A",
    title: <>Time, <em>re-imagined.</em></>,
    description: "Health sensors and notifications, on your wrist.",
    image: "/images/Smartwatch.jpeg",
  },
  {
    id: "tablets",
    number: "05",
    name: "Tablets",
    button: "Shop tablets",
    accent: "#F078A5",
    title: <>Canvas meets <em>compute.</em></>,
    description: "A sketchbook, a studio, and a second screen.",
    image: "/images/tablets.jpeg",
  },
  {
    id: "accessories",
    number: "06",
    name: "Accessories",
    button: "Shop accessories",
    accent: "#59CFC4",
    title: <>The <em>details</em> that matter.</>,
    description: "Chargers, cables and everything in between.",
    image: "/images/accessories.jpeg",
  },
];

const assurances = [
  "Genuine serial numbers",
  "No-cost EMI on cards",
  "Ships in 24hrs",
  "Sealed manufacturer warranty",
  "Free express delivery over Rs5000",
  "7-day replacement",
];

function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let frame;

    const move = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform =
          `translate3d(${mouseX}px,${mouseY}px,0) translate(-50%,-50%)`;
      }
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;

      if (ringRef.current) {
        ringRef.current.style.transform =
          `translate3d(${ringX}px,${ringY}px,0) translate(-50%,-50%)`;
      }

      frame = requestAnimationFrame(animate);
    };

    const down = () => ringRef.current?.classList.add("cursor-pressed");
    const up = () => ringRef.current?.classList.remove("cursor-pressed");

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);

    frame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div className="custom-cursor-ring" ref={ringRef} />
      <div className="custom-cursor-dot" ref={dotRef} />
    </>
  );
}

function CurvedImage({ image, name }) {
  return (
    <div className="curved-image">
      <img src={image} alt={name} draggable="false" />
      <div className="image-gloss" />
    </div>
  );
}

function ProductRing({ activeIndex, onSelect }) {
  const [rotation, setRotation] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const dragRef = useRef({
    startX: 0,
    startRotation: 0,
    moved: false,
  });

  const angle = 360 / categories.length;
  const radius = 245;

  useEffect(() => {
    setRotation(-activeIndex * angle);
  }, [activeIndex, angle]);

  const handlePointerDown = (e) => {
    if (e.target.closest(".ring-card")) return;

    dragRef.current = {
      startX: e.clientX,
      startRotation: rotation,
      moved: false,
    };

    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    setPointer({
      x: Math.max(
        -1,
        Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2)
      ),
      y: Math.max(
        -1,
        Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2)
      ),
    });

    if (!dragging) return;

    const difference = e.clientX - dragRef.current.startX;

    if (Math.abs(difference) > 5) {
      dragRef.current.moved = true;
    }

    setRotation(
      dragRef.current.startRotation + difference * 0.48
    );
  };

  const handlePointerUp = () => {
    if (!dragging) return;

    setDragging(false);

    if (!dragRef.current.moved) return;

    const normalized = ((rotation % 360) + 360) % 360;
    const nearest = Math.round(normalized / angle);
    const index = (categories.length - nearest) % categories.length;

    onSelect((index + categories.length) % categories.length);

    window.setTimeout(() => {
      dragRef.current.moved = false;
    }, 80);
  };

  return (
    <div
      className="ring-stage"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setPointer({ x: 0, y: 0 })}
      style={{
        "--pointer-x": pointer.x,
        "--pointer-y": pointer.y,
      }}
    >
      <div className="ring-halo" />

      <div className="ring-underlay">
        <div className="ring-underlay-inner" />
      </div>

      <div className="ring-orbit orbit-one" />

      <div
        className={`product-ring ${dragging ? "is-dragging" : ""}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          "--ring-rotation": `${rotation}deg`,
        }}
      >
        {categories.map((item, index) => {
          const relativeAngle = index * angle + rotation;
          const depth = Math.cos(relativeAngle * Math.PI / 180);

          return (
            <button
              key={item.id}
              type="button"
              className={`ring-card ${
                activeIndex === index ? "selected" : ""
              }`}
              style={{
                "--card-angle": `${index * angle}deg`,
                "--card-z": `${radius}px`,
                "--card-opacity": 0.24 + ((depth + 1) / 2) * 0.76,
                "--card-scale": 0.78 + ((depth + 1) / 2) * 0.22,
                "--card-accent": item.accent,
                "--card-depth": depth,
              }}
              onClick={() => {
                if (!dragRef.current.moved) onSelect(index);
              }}
              aria-label={`Select ${item.name}`}
              draggable="false"
            >
              <span className="ring-card-inner">
                <CurvedImage image={item.image} name={item.name} />
              </span>
              <span className="ring-card-frame" />
            </button>
          );
        })}
      </div>
    </div>
  );
}

function AnnouncementStrip() {
  const renderTrack = (direction, muted = false) => (
    <div className={`announcement-track ${direction} ${muted ? "muted" : ""}`}>
      <div className="announcement-content">
        {[...assurances, ...assurances].map((item, index) => (
          <span className="announcement-item" key={`${item}-${index}`}>
            {item}
            <span className="announcement-star">✦</span>
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <section className="announcement-section" id="trust-strip">
      <div className="announcement-yellow-line" />

      <div className="announcement-inner">
        {renderTrack("move-left")}
        {renderTrack("move-right", true)}
      </div>
    </section>
  );
}

function TrustSection() {
  const textRef = useRef(null);
  const [reveal, setReveal] = useState(0);

useEffect(() => {
  const update = () => {
    if (!textRef.current) return;

    const rect = textRef.current.getBoundingClientRect();

    // Start revealing when the text enters the lower part
    // of the screen, and finish after it has moved upward.
    const startPoint = window.innerHeight * 0.82;
    const scrollDistance = rect.height + window.innerHeight * 1.2;

    const progress = Math.max(
  0,
  Math.min(
    1,
    (window.innerHeight * 0.85 - rect.top) /
      (rect.height * 1.15)
  )
);
    setReveal(progress * 100);
  };

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);

  update();

  return () => {
    window.removeEventListener("scroll", update);
    window.removeEventListener("resize", update);
  };
}, []);

  const stats = [
    ["24", "Flagship devices in stock"],
    ["06", "Curated categories"],
    ["24h", "Dispatch window"],
    ["7-day", "Replacement guarantee"],
  ];

  return (
    <section className="trust-section" id="why-nexora">
      <div className="trust-content">
        <div className="trust-heading-block">
  <span className="section-kicker">WHY NEXORA</span>
</div>

        <p
          ref={textRef}
          className="trust-reveal"
          style={{ "--reveal": `${reveal}%` }}
        >
          {[
            "We carry fewer devices than a marketplace —",
            "on purpose. Every item is sourced from the brand,",
            "checked against its serial, and shipped sealed",
            "with the full warranty. Less scrolling.",
            "More certainty.",
          ].map((line, index) => (
            <span
              className="trust-reveal-line"
              key={line}
              style={{ "--line-index": index }}
            >
              {line}
            </span>
          ))}
        </p>
      </div>

      <div className="trust-stats">
        {stats.map(([number, description]) => (
          <div className="trust-stat" key={number}>
            <div className="trust-stat-number">{number}</div>
            <div className="trust-stat-description">{description}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

const departmentImages = [
  {
    ...categories[0],
    id: "smartphones",
    name: "Smartphones",
    className: "department-phone",
  },
  {
    ...categories[1],
    name: "Laptops",
    className: "department-laptop",
  },
  {
    ...categories[2],
    name: "Headphones",
    className: "department-headphones",
  },
  {
    ...categories[3],
    name: "Smartwatches",
    className: "department-small",
  },
  {
    ...categories[4],
    name: "Tablets",
    className: "department-small",
  },
  {
    ...categories[5],
    name: "Accessories",
    className: "department-small",
  },
];

function DepartmentSection() {
  return (
    <section className="department-section" id="departments">
      <div className="department-heading">
        <div className="department-heading-left">
          <span className="section-kicker">THE DEPARTMENTS</span>

          <h2>
            Six aisles. <em>Nothing</em> filler.
          </h2>
        </div>

        <p className="department-intro">
          Pick a department to see every device we stock in it,
          with live prices and stock.
        </p>
      </div>

      <div className="department-grid">
        {departmentImages.map((item) => (
          <a
            href={`/category/${item.id}`}
            className={`department-card ${item.className}`}
            key={item.id}
          >
            <img src={item.image} alt={item.name} />

            <div className="department-card-overlay" />

            <div className="department-card-info">
              <span>{item.number} / 06</span>
              <h3>{item.name}</h3>
            </div>

            <span className="department-card-arrow">↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}

// Replace these sample fields with your actual product catalogue.
const featuredProducts = [
  {
    brand: "APPLE",
    name: "iPhone 16 Pro Max",
    price: "₹1,44,900",
    rating: "★★★★★",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1000&q=85",
    tag: "EDITOR'S PICK",
    filters: ["Editors Pick", "Trending"],
  },
  {
    brand: "APPLE",
    name: "MacBook Pro M4",
    price: "₹1,69,900",
    rating: "★★★★★",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=85",
    tag: "EDITOR'S PICK",
    filters: ["Editors Pick", "Trending"],
  },
  {
    brand: "SONY",
    name: "WH-1000XM5",
    price: "₹29,990",
    rating: "★★★★★",
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1000&q=85",
    tag: "TRENDING",
    filters: ["Trending", "Just Landed"],
  },
  {
    brand: "SAMSUNG",
    name: "Galaxy S25 Ultra",
    price: "₹1,29,999",
    rating: "★★★★★",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1000&q=85",
    tag: "JUST LANDED",
    filters: ["Just Landed", "Editors Pick"],
  },
  {
    brand: "APPLE",
    name: "Apple Watch Series 10",
    price: "₹46,900",
    rating: "★★★★★",
    image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=1000&q=85",
    tag: "TRENDING",
    filters: ["Trending", "Editors Pick"],
  },
  {
    brand: "SONY",
    name: "BRAVIA 4K Smart TV",
    price: "₹89,990",
    rating: "★★★★★",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=1000&q=85",
    tag: "JUST LANDED",
    filters: ["Just Landed", "Trending"],
  },
  {
    brand: "APPLE",
    name: "iPad Pro M4",
    price: "₹99,900",
    rating: "★★★★★",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1000&q=85",
    tag: "EDITOR'S PICK",
    filters: ["Editors Pick", "Just Landed"],
  },
];

function EditSection() {
  const [activeFilter, setActiveFilter] = useState("Editors Pick");

  const filters = ["Editors Pick", "Trending", "Just Landed"];

  const visibleProducts = featuredProducts.filter((product) =>
  product.filters.includes(activeFilter)
);

  return (
    <section className="edit-section" id="the-edit">
      <div className="edit-heading">
        <div className="edit-heading-left">
          <span className="section-kicker">THE EDIT</span>

          <h2>
            What are people <em>actually</em> buying.
          </h2>
        </div>

        <div className="edit-filter-panel">
          <div className="edit-filters">
            {filters.map((filter) => (
              <button
                key={filter}
                className={activeFilter === filter ? "active" : ""}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="product-grid">
        {visibleProducts.map((product) => (
          <article className="product-card" key={product.name}>
            <div className="product-image">
              <img src={product.image} alt={product.name} />
              <span className="product-tag">{product.tag}</span>
            </div>

            <div className="product-details">
              <div className="product-rating">{product.rating}</div>
              <span className="product-brand">{product.brand}</span>

              <div className="product-bottom">
                <div>
                  <h3>{product.name}</h3>
                  <p>{product.price}</p>
                </div>

                <button
                  className="product-add"
                  aria-label={`Add ${product.name}`}
                >
                  +
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const spotlightProducts = [
  {
    brand: "APPLE",
    name: "iPhone 16 Pro Max",
    price: "₹1,44,900",
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=1200&q=85",
    specs: ["6.9” Super Retina XDR", "A18 Pro chip", "48MP Fusion camera"],
  },
  {
    brand: "APPLE",
    name: "MacBook Pro",
    price: "₹1,69,900",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1400&q=90",
    specs: ["Liquid Retina XDR", "Apple silicon", "Up to 24-hour battery"],
  },
  {
    brand: "APPLE",
    name: "iPad Pro",
    price: "₹99,900",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1400&q=90",
    specs: ["Ultra Retina XDR", "M4 chip", "Apple Pencil Pro ready"],
  },
  {
    brand: "SONY",
    name: "BRAVIA XR TV",
    price: "₹1,29,990",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=1400&q=90",
    specs: ["4K HDR picture", "Cognitive Processor XR", "Google TV"],
  },
  {
    brand: "SONY",
    name: "WH-1000XM5",
    price: "₹29,990",
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=1400&q=90",
    specs: ["Industry-leading ANC", "30-hour battery", "High-resolution audio"],
  },
  {
    brand: "APPLE",
    name: "Apple Watch Series 10",
    price: "₹46,900",
    image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=1400&q=90",
    specs: [
      "Always-On Retina display",
      "Sleep apnoea notifications",
      "Water resistant",
    ],
  },
];

function SpotlightSection() {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);

  const [progress, setProgress] = useState(0);
  const [maxTravel, setMaxTravel] = useState(0);

useEffect(() => {
  const measure = () => {
    if (!viewportRef.current || !trackRef.current) return;

    setMaxTravel(
      Math.max(
        0,
        trackRef.current.scrollWidth -
          viewportRef.current.clientWidth
      )
    );
  };

  const update = () => {
    if (!sectionRef.current) return;

    const rect = sectionRef.current.getBoundingClientRect();
    const travel =
      sectionRef.current.offsetHeight - window.innerHeight;

    const moved = Math.min(Math.max(-rect.top, 0), travel);

    setProgress(travel > 0 ? moved / travel : 0);
  };

  const handleResize = () => {
    measure();
    update();
  };

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", handleResize);

  measure();
  update();

  const resizeObserver = new ResizeObserver(() => {
    measure();
    update();
  });

  if (trackRef.current) resizeObserver.observe(trackRef.current);
  if (viewportRef.current) resizeObserver.observe(viewportRef.current);

  return () => {
    window.removeEventListener("scroll", update);
    window.removeEventListener("resize", handleResize);
    resizeObserver.disconnect();
  };
}, []);

  return (
    <section
      className="spotlight-section"
      id="spotlight"
      ref={sectionRef}
    >
      <div className="spotlight-sticky">

        <div className="spotlight-heading">
          <span className="section-kicker">SPOTLIGHT</span>

          <h2>
            Built to be <em>held.</em>
          </h2>
        </div>

        <div
          className="spotlight-track-viewport"
          ref={viewportRef}
        >
          <div
            className="spotlight-track"
            ref={trackRef}
            style={{
              transform: `translate3d(${-progress * maxTravel}px, 0, 0)`,
            }}
          >
            {spotlightProducts.map((product, index) => (
              <article
                className="spotlight-card"
                key={product.name}
              >
                <div className="spotlight-image-wrap">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />

                  <span className="spotlight-index">
                    0{index + 1} / 06
                  </span>
                </div>

                <div className="spotlight-product-meta">
                  <span>{product.brand}</span>

                  <h3>{product.name}</h3>

                  <div className="spotlight-specs">
                    {product.specs.map((spec) => (
                      <span key={spec}>{spec}</span>
                    ))}
                  </div>

                  <div className="spotlight-price-row">
                    <strong>{product.price}</strong>
                    <span>Explore device ↗</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="spotlight-footer">
          <span>SCROLL TO EXPLORE</span>

          <div className="spotlight-progress">
            <span style={{ width: `${progress * 100}%` }} />
          </div>

          <span>06 DEVICES</span>
        </div>
      </div>
    </section>
  );
}

function LaunchOfferSection() {
  const initialSeconds =
    37 * 24 * 60 * 60 + 2 * 60 * 60 + 22 * 60 + 9;

  const [remaining, setRemaining] = useState(initialSeconds);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining((value) => Math.max(0, value - 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const days = Math.floor(remaining / 86400);
  const hours = Math.floor((remaining % 86400) / 3600);
  const minutes = Math.floor((remaining % 3600) / 60);
  const seconds = remaining % 60;

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText("NEXORA10");
    } catch {
      const field = document.createElement("textarea");
      field.value = "NEXORA10";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }
  };

  return (
    <section
      className="launch-offer-section"
      id="launch-offer"
    >
      <div className="launch-offer-panel">
        <div className="offer-copy">
          <span className="section-kicker">
            NEXORA SPECIAL LAUNCH
          </span>

          <h2>10% off</h2>
          <h3>your first device</h3>

          <p>
            Get 10% off on your first order. Minimum order ₹5,000.
          </p>

          <div className="offer-actions">
            <button
              className="coupon-code"
              onClick={copyCode}
              aria-label="Copy NEXORA10 coupon code"
            >
              <span>NEXORA10</span>
              <span className="copy-label">COPY ↗</span>
            </button>

            <a
              className="offer-shop-button"
              href="#the-edit"
            >
              Start shopping <ArrowRight size={17} />
            </a>
          </div>
        </div>

        <div className="offer-countdown">
          <span className="countdown-label">
            OFFER CLOSES IN
          </span>

          <div className="countdown-values">
            {[
              [days, "DAYS"],
              [hours, "HRS"],
              [minutes, "MINS"],
              [seconds, "SECS"],
            ].map(([value, label]) => (
              <div className="countdown-unit" key={label}>
                <strong>{String(value).padStart(2, "0")}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [buttonPosition, setButtonPosition] = useState({
    x: 0,
    y: 0,
  });
  const [scrollProgress, setScrollProgress] = useState(0);

  const progressStart = useRef(performance.now());
  const activeRef = useRef(0);

  const category = categories[activeIndex];

  const changeCategory = (index) => {
    const next =
      (index + categories.length) % categories.length;

    activeRef.current = next;
    setActiveIndex(next);
    setProgress(0);
    progressStart.current = performance.now();
  };

  // Automatically rotates the category carousel.
  useEffect(() => {
    let frame;

    const tick = () => {
      const elapsed =
        performance.now() - progressStart.current;

      if (elapsed >= CATEGORY_DURATION) {
        const next =
          (activeRef.current + 1) % categories.length;

        activeRef.current = next;
        setActiveIndex(next);
        setProgress(0);
        progressStart.current = performance.now();
      } else {
        setProgress((elapsed / CATEGORY_DURATION) * 100);
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, []);

  // Overall page scroll progress.
  useEffect(() => {
    const updateScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

      setScrollProgress(
        maxScroll > 0
          ? (window.scrollY / maxScroll) * 100
          : 0
      );
    };

    window.addEventListener("scroll", updateScroll, {
      passive: true,
    });

    updateScroll();

    return () => {
      window.removeEventListener("scroll", updateScroll);
    };
  }, []);

  const handleButtonMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    setButtonPosition({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 14,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 10,
    });
  };

  return (
    <>
      <CustomCursor />

      <div
        className="page-scroll-progress"
        style={{
          transform: `scaleX(${scrollProgress / 100})`,
        }}
      />

      <Header hidden={false} />

      <main
        className="nexora-main"
        id="categories"
        style={{ "--accent": category.accent }}
      >
        <div
          className="ambient-background"
          aria-hidden="true"
        />

        <section className="showcase">
          <div
            className="category-content"
            key={category.id}
          >
            <div className="category-eyebrow">
              <span className="category-counter">
                {category.number}/06
              </span>

              <span className="eyebrow-divider" />

              <span className="category-name-label">
                {category.name}
              </span>
            </div>

            <div className="category-heading-wrap">
              <h1 className="category-heading">
                {category.title}
              </h1>
            </div>

            <p className="category-description">
              {category.description}
            </p>

            <div className="category-actions">
              <button
                className="shop-category-button"
                onMouseMove={handleButtonMove}
                onMouseLeave={() =>
                  setButtonPosition({ x: 0, y: 0 })
                }
                style={{
                  "--magnet-x": `${buttonPosition.x}px`,
                  "--magnet-y": `${buttonPosition.y}px`,
                }}
              >
                <span>{category.button}</span>

                <span className="shop-arrow">
                  <ArrowRight size={19} />
                </span>
              </button>

              <button
                className="browse-button"
                onClick={() =>
                  changeCategory(activeIndex + 1)
                }
              >
                Browse all 6 categories
              </button>
            </div>
          </div>

          <div className="showcase-visual">
            <ProductRing
              activeIndex={activeIndex}
              onSelect={changeCategory}
            />
          </div>
        </section>

        <div className="showcase-bottom">
          <div className="category-pagination">
            {categories.map((item, index) => (
              <button
                key={item.id}
                className={`pagination-item ${
                  activeIndex === index ? "active" : ""
                }`}
                onClick={() => changeCategory(index)}
              >
                <span className="pagination-number">
                  {item.number}
                </span>

                <span className="pagination-name">
                  {item.name}
                </span>

                <span className="pagination-progress">
                  <span
                    style={{
                      width:
                        activeIndex === index
                          ? `${progress}%`
                          : "0%",
                      backgroundColor: item.accent,
                    }}
                  />
                </span>
              </button>
            ))}
          </div>

          <div className="drag-hint">
            <Navigation size={25} strokeWidth={1.5} />
            <span>DRAG THE RING</span>
          </div>

          <div className="scroll-indicator">
            <div className="scroll-line">
              <span />
            </div>
            <span>SCROLL</span>
          </div>
        </div>
      </main>

      <AnnouncementStrip />
      <TrustSection />
      <DepartmentSection />
      <EditSection />
      <SpotlightSection />
      <LaunchOfferSection />
      <Footer />
    </>
  );
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "");

  if (path === "/wishlist") {
    return (
      <>
        <CustomCursor />
        <WishlistPage />
      </>
    );
  }

  if (path === "/cart") {
    return (
      <>
        <CustomCursor />
        <CartPage />
      </>
    );
  }

  if (path === "/signin") {
    return (
      <>
        <CustomCursor />
        <SignInPage />
      </>
    );
  }

  if (path === "/offers") {
    return (
      <>
        <CustomCursor />
        <OffersPage />
      </>
    );
  }

  return <HomePage />;
}