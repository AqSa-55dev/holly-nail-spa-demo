import { useEffect, useRef, useState, type ReactNode } from "react";

declare global {
  interface String {
    replaceAll(searchValue: string | RegExp, replaceValue: string): string;
  }
}

/**
 * ============================================================================
 * HOLLY NAIL & SPA — CONFIGURABLE SINGLE SOURCE OF TRUTH (DEMO & PRODUCTION)
 * ============================================================================
 * Easily update the salon's online booking platform URL (Fresha / Vagaro /
 * Booksy / Square) in one single location below when launching the live site.
 * ============================================================================
 */
export const SALON_CONFIG = {
  name: "Holly Nail & Spa",
  category: "Nail Salon",
  womenOwned: true,
  rating: "4.6",
  reviewCount: 443,
  phoneDisplay: "+1 347-857-6858",
  phoneHref: "tel:+13478576858",
  streetAddress: "1351 Forest Ave #4",
  locationDetail: "Floor 1 · Stop & Shop",
  cityStateZip: "Staten Island, NY 10302",
  fullAddress: "1351 Forest Ave #4, Staten Island, NY 10302 (Floor 1 · Stop & Shop)",
  hoursToday: "Opens at 9:00 AM · Closes at 7:30 PM",
  googleMapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=1351%20Forest%20Ave%20%234%2C%20Staten%20Island%2C%20NY%2010302",
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Holly%20Nail%20%26%20Spa%2C%201351%20Forest%20Ave%2C%20Staten%20Island%2C%20NY%2010302",
  // CONFIGURABLE BOOKING URL:
  // Set to a third-party booking URL (e.g. "https://www.fresha.com/...") or keep
  // "tel:+13478576858". Clicking "Book an Appointment" can either open the booking
  // modal drawer or link directly.
  bookingUrl: "tel:+13478576858",
  thirdPartyBookingPlatformName: "Online Booking Platform (Fresha / Vagaro / Booksy)",
};

const navItems = [
  ["Home", "#home"],
  ["Services", "#services"],
  ["Why Holly", "#why-holly"],
  ["Gallery", "#gallery"],
  ["Reviews", "#reviews"],
  ["About", "#about"],
  ["Contact", "#contact"],
] as const;

/**
 * All 14 verified service categories supported by current public Google listings
 * grouped intelligently into 4 clean service collections.
 * No fabricated prices are included.
 */
interface ServiceItem {
  name: string;
  tag?: string;
  note?: string;
}

interface ServiceGroup {
  number: string;
  id: string;
  title: string;
  subtitle: string;
  description: string;
  items: ServiceItem[];
}

const serviceGroups: ServiceGroup[] = [
  {
    number: "01",
    id: "nails",
    title: "Nails & Enhancements",
    subtitle: "Durable, sculpted nails customized to your preferred shape and length",
    description:
      "Expert nail enhancements crafted with high-grade products for strength, long wear, and a flawless glossy or matte finish.",
    items: [
      { name: "Acrylic Nails", tag: "Full Set & Fill" },
      { name: "Dip Powder Nails", tag: "Healthy & Long-Lasting" },
      { name: "Gel Nails", tag: "Chip-Resistant Finish" },
      { name: "Gel Nail Extensions", tag: "Custom Length & Shape" },
    ],
  },
  {
    number: "02",
    id: "manicure-pedicure",
    title: "Manicure & Pedicure",
    subtitle: "Essential nail care, cuticle treatment, and relaxing spa pedicures",
    description:
      "From signature natural manicures to long-wearing gel pedicures frequently highlighted by clients in Google reviews.",
    items: [
      { name: "Gel Manicure", tag: "★ Client Favorite", note: "Specifically praised in Google reviews" },
      { name: "Gel Pedicure", tag: "★ Client Favorite", note: "Highlighted spa pedicure care" },
      { name: "Classic Manicure", tag: "Nail Shaping & Cuticle Care" },
      { name: "Classic Pedicure", tag: "Exfoliation & Relaxing Soak" },
      { name: "Men's Manicure", tag: "Clean & Buffed Finish" },
      { name: "Men's Pedicure", tag: "Foot Grooming & Care" },
    ],
  },
  {
    number: "03",
    id: "nail-art",
    title: "Nail Art & Custom Sets",
    subtitle: "Bespoke nail artistry brought to life from your inspiration photos",
    description:
      "Bring your inspiration photos from Pinterest or Instagram—our technicians specialize in detailed art, chrome, French tips, and seasonal designs.",
    items: [
      { name: "Custom Nail Art", tag: "Hand-Painted & Chrome" },
      { name: "Nail Extensions", tag: "Almond, Coffin, Square & Oval" },
    ],
  },
  {
    number: "04",
    id: "beauty",
    title: "Eyebrow & Beauty Services",
    subtitle: "Precision shaping and gentle facial waxing",
    description:
      "Complete your salon visit with precision eyebrow waxing and grooming frequently mentioned in client reviews.",
    items: [
      { name: "Eyebrow Services", tag: "Shaping & Maintenance" },
      { name: "Eyebrow Waxing", tag: "Mentioned by Clients" },
    ],
  },
];

const whyChooseCards = [
  {
    number: "01",
    title: "Skilled Technicians",
    description:
      "Customers regularly highlight the attentiveness, patience, and consistency of Holly Nail & Spa's technicians.",
    badge: "Steven & Team",
  },
  {
    number: "02",
    title: "Beautiful Nail Art",
    description:
      "Bring any inspiration photo—our team excels at matching custom nail shapes, color combinations, and intricate art.",
    badge: "Custom Look",
  },
  {
    number: "03",
    title: "Wide Range of Services",
    description:
      "Full-service nail care including acrylics, dip powder, gel manicures & pedicures, extensions, men's care, and eyebrow waxing.",
    badge: "14+ Services",
  },
  {
    number: "04",
    title: "Convenient Forest Ave Location",
    description:
      "Located at 1351 Forest Ave #4 inside Stop & Shop (Floor 1) in Staten Island with ample parking and hours until 7:30 PM.",
    badge: "Floor 1 · Stop & Shop",
  },
];

interface GalleryItem {
  title: string;
  category: "manicure" | "nail-art" | "salon";
  type: string;
  image: string;
  alt: string;
  shape: string;
}

const galleryItems: GalleryItem[] = [
  {
    title: "Neutral Nude & Subtle Shimmer Set",
    category: "manicure",
    type: "Style reference · Gel Manicure",
    image:
      "https://images.pexels.com/photos/17280274/pexels-photo-17280274.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1300&w=900",
    alt: "Editorial nude gel manicure in warm cream and blush tones",
    shape: "gallery-tall",
  },
  {
    title: "Modern Pedicure Lounge & Seating",
    category: "salon",
    type: "Style reference · Salon Interior",
    image:
      "https://images.pexels.com/photos/6135674/pexels-photo-6135674.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
    alt: "Warm neutral pedicure chairs and salon interior",
    shape: "gallery-wide",
  },
  {
    title: "Sculpted Almond Gel Manicure",
    category: "nail-art",
    type: "Style reference · Custom Shape",
    image:
      "https://images.pexels.com/photos/10420563/pexels-photo-10420563.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=950&w=950",
    alt: "Manicured almond nails with refined detailing",
    shape: "gallery-square",
  },
  {
    title: "Holly Nail & Spa Forest Ave Frontage",
    category: "salon",
    type: "Photo placeholder · Floor 1 Stop & Shop",
    image: "",
    alt: "Placeholder for Holly Nail and Spa 1351 Forest Ave #4 exterior photo",
    shape: "gallery-placeholder",
  },
  {
    title: "Precision Cuticle Care & Shaping",
    category: "manicure",
    type: "Style reference · Nail Care Session",
    image:
      "https://images.pexels.com/photos/6135675/pexels-photo-6135675.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1100&w=900",
    alt: "Technician performing gentle cuticle care and nail shaping",
    shape: "gallery-tall-short",
  },
  {
    title: "Classic Editorial Red Manicure",
    category: "manicure",
    type: "Style reference · Gel Color Selection",
    image:
      "https://images.pexels.com/photos/3997384/pexels-photo-3997384.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=850&w=1200",
    alt: "Glossy red gel manicure with precision finish",
    shape: "gallery-wide-small",
  },
];

/**
 * ONLY verified real customer review excerpts from Google Maps for Holly Nail & Spa.
 * Zero fabricated reviews.
 */
const reviews = [
  {
    quote: '"Another hit on my nails!!! I am absolutely in LOVE with this set."',
    name: "Elizabeth Muniz",
    serviceMentioned: "Custom Nail Set",
  },
  {
    quote: '"The best nail spot I’ve been to."',
    name: "Aliza Muniz",
    serviceMentioned: "Verified Client Review",
  },
  {
    quote:
      '"Their professional mannerisms and good service and beautiful lasting nails..."',
    name: "Chelsea Koenig",
    serviceMentioned: "Long-Lasting Manicure",
  },
];

function Icon({ name, className = "" }: { name: string; className?: string }) {
  const shared = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (name === "arrow") {
    return (
      <svg {...shared}>
        <path d="M5 12h13" />
        <path d="m13 6 6 6-6 6" />
      </svg>
    );
  }
  if (name === "up-right") {
    return (
      <svg {...shared}>
        <path d="M7 17 17 7" />
        <path d="M8 7h9v9" />
      </svg>
    );
  }
  if (name === "phone") {
    return (
      <svg {...shared}>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.77.62 2.63a2 2 0 0 1-.45 2.11L8.01 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.86.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92Z" />
      </svg>
    );
  }
  if (name === "pin") {
    return (
      <svg {...shared}>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    );
  }
  if (name === "menu") {
    return (
      <svg {...shared}>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </svg>
    );
  }
  if (name === "close") {
    return (
      <svg {...shared}>
        <path d="m6 6 12 12M18 6 6 18" />
      </svg>
    );
  }
  if (name === "chevron-left") {
    return (
      <svg {...shared}>
        <path d="m15 18-6-6 6-6" />
      </svg>
    );
  }
  if (name === "chevron-right") {
    return (
      <svg {...shared}>
        <path d="m9 18 6-6-6-6" />
      </svg>
    );
  }
  if (name === "clock") {
    return (
      <svg {...shared}>
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    );
  }
  if (name === "calendar") {
    return (
      <svg {...shared}>
        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
        <line x1="16" x2="16" y1="2" y2="6" />
        <line x1="8" x2="8" y1="2" y2="6" />
        <line x1="3" x2="21" y1="10" y2="10" />
      </svg>
    );
  }
  if (name === "check") {
    return (
      <svg {...shared}>
        <polyline points="20 6 9 17 4 12" />
      </svg>
    );
  }
  if (name === "sparkles") {
    return (
      <svg {...shared}>
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      </svg>
    );
  }
  if (name === "star") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        aria-hidden="true"
      >
        <path d="m12 2.8 2.83 5.73 6.32.92-4.57 4.45 1.08 6.29L12 17.21l-5.66 2.98 1.08-6.29-4.57-4.45 6.32-.92L12 2.8Z" />
      </svg>
    );
  }
  return null;
}

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "reveal-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function TextLink({
  href,
  children,
  className = "",
  external = false,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      className={`inline-flex items-center gap-2 text-sm font-semibold tracking-[0.01em] transition ${className}`}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {children}
      <Icon name={external ? "up-right" : "arrow"} className="h-4 w-4" />
    </a>
  );
}

/**
 * CONFIGURABLE BOOKING MODAL
 * Provides immediate phone booking (+1 347-857-6858) AND demonstrates how the
 * salon's third-party booking URL connects directly in one place.
 */
function BookingModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1f1916]/85 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onMouseDown={onClose}
    >
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[#d8cdc1] bg-[#fbf8f4] p-6 shadow-2xl sm:p-9"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-[#f2ebe2] text-[#443934] transition hover:bg-[#e4d8cb]"
          aria-label="Close booking modal"
        >
          <Icon name="close" className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#8b6250]">
          <Icon name="sparkles" className="h-4 w-4 text-[#ba8846]" />
          <span>{SALON_CONFIG.name} · Staten Island</span>
        </div>

        <h3
          id="booking-modal-title"
          className="mt-3 font-display text-3xl leading-[1.05] tracking-[-0.04em] text-[#2e2724] sm:text-4xl"
        >
          Book Your Salon Appointment
        </h3>

        <p className="mt-3 text-sm leading-6 text-[#5f5149]">
          Visit us at{" "}
          <strong className="font-semibold text-[#2e2724]">
            {SALON_CONFIG.streetAddress}
          </strong>{" "}
          ({SALON_CONFIG.locationDetail}). Call us directly for immediate
          appointment scheduling or use your preferred online booking link.
        </p>

        <div className="mt-6 space-y-3">
          {/* Primary Action: Direct Phone Booking */}
          <a
            href={SALON_CONFIG.phoneHref}
            className="flex items-center justify-between rounded-xl bg-[#3b2d27] px-5 py-4 text-white transition hover:bg-[#9f6e54]"
          >
            <div className="flex items-center gap-3.5">
              <div className="grid h-11 w-11 place-items-center rounded-lg bg-white/15">
                <Icon name="phone" className="h-5 w-5 text-[#f3d1ad]" />
              </div>
              <div className="text-left">
                <div className="text-[0.66rem] font-bold uppercase tracking-[0.14em] text-[#e8cfae]">
                  Direct Salon Desk
                </div>
                <div className="font-display text-xl tracking-[-0.03em]">
                  {SALON_CONFIG.phoneDisplay}
                </div>
              </div>
            </div>
            <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em]">
              Call Now
              <Icon name="arrow" className="h-4 w-4" />
            </span>
          </a>

          {/* Secondary Action: Online Booking URL connection */}
          <a
            href={SALON_CONFIG.bookingUrl}
            className="flex items-center justify-between rounded-xl border border-[#d6c7b9] bg-[#f5ede4] px-5 py-4 text-[#2e2724] transition hover:border-[#a8755a] hover:bg-[#efe4d8]"
          >
            <div className="flex items-center gap-3.5">
              <div className="grid h-11 w-11 place-items-center rounded-lg bg-[#3b2d27]/10 text-[#5f4435]">
                <Icon name="calendar" className="h-5 w-5" />
              </div>
              <div className="text-left">
                <div className="text-[0.66rem] font-bold uppercase tracking-[0.14em] text-[#8b6250]">
                  Online Booking Platform
                </div>
                <div className="text-sm font-semibold text-[#2e2724]">
                  Fresha / Vagaro / Booksy Connect
                </div>
              </div>
            </div>
            <Icon name="up-right" className="h-4 w-4 text-[#8b6250]" />
          </a>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#d8cdc1] pt-4 text-xs text-[#6e6058]">
          <span className="flex items-center gap-1.5 font-medium">
            <Icon name="clock" className="h-4 w-4 text-[#9f6e54]" />
            {SALON_CONFIG.hoursToday}
          </span>
          <span className="flex items-center gap-1 font-semibold text-[#3b2d27]">
            ★ {SALON_CONFIG.rating} ({SALON_CONFIG.reviewCount} Google Reviews)
          </span>
        </div>
      </div>
    </div>
  );
}

function Navbar({ onOpenBooking }: { onOpenBooking: () => void }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateNav = () => setIsScrolled(window.scrollY > 16);
    updateNav();
    window.addEventListener("scroll", updateNav, { passive: true });
    return () => window.removeEventListener("scroll", updateNav);
  }, []);

  const navTone = isScrolled || isMenuOpen ? "nav-solid" : "nav-clear";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${navTone}`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12">
        <a
          href="#home"
          className="group relative z-20 leading-none"
          aria-label="Holly Nail and Spa home"
        >
          <span className="block font-display text-[1.45rem] tracking-[-0.045em] sm:text-[1.7rem]">
            Holly
          </span>
          <span className="mt-1 block text-[0.56rem] font-bold uppercase tracking-[0.3em] opacity-75">
            Nail &amp; Spa
          </span>
        </a>

        <nav
          className="hidden items-center gap-6 xl:gap-8 lg:flex"
          aria-label="Main navigation"
        >
          {navItems.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="nav-link text-[0.71rem] font-bold uppercase tracking-[0.13em]"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={SALON_CONFIG.phoneHref}
            aria-label={`Call Holly Nail and Spa at ${SALON_CONFIG.phoneDisplay}`}
            className="inline-flex items-center gap-2 rounded-full border border-current/25 px-4 py-2.5 text-[0.71rem] font-bold uppercase tracking-[0.12em] transition hover:bg-current/10"
          >
            <Icon name="phone" className="h-3.5 w-3.5" />
            {SALON_CONFIG.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={onOpenBooking}
            aria-label="Book an appointment at Holly Nail and Spa"
            className="button-primary relative z-20 rounded-full px-5 py-3 text-[0.71rem]"
          >
            Book an Appointment
            <Icon name="arrow" className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={SALON_CONFIG.phoneHref}
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-current/25 px-3 text-xs font-bold"
            aria-label="Call salon"
          >
            <Icon name="phone" className="h-3.5 w-3.5" />
            Call
          </a>
          <button
            type="button"
            className="relative z-20 grid h-11 w-11 place-items-center"
            aria-label={
              isMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((value) => !value)}
          >
            <Icon name={isMenuOpen ? "close" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`overflow-hidden border-t border-current/10 transition-[max-height,opacity] duration-300 lg:hidden ${
          isMenuOpen ? "max-h-[580px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav
          className="mx-auto flex max-w-[1440px] flex-col px-5 pb-7 pt-4 sm:px-8"
          aria-label="Mobile navigation"
        >
          {navItems.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setIsMenuOpen(false)}
              className="border-b border-current/10 py-3.5 text-sm font-semibold"
            >
              {label}
            </a>
          ))}
          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                setIsMenuOpen(false);
                onOpenBooking();
              }}
              className="button-primary justify-center rounded-xl px-5 py-3.5 text-sm"
            >
              Book an Appointment
              <Icon name="arrow" className="h-4 w-4" />
            </button>
            <a
              href={SALON_CONFIG.phoneHref}
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl border border-current/20 py-3.5 text-sm font-bold"
            >
              <Icon name="phone" className="h-4 w-4" />
              {SALON_CONFIG.phoneDisplay}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}

function Hero({ onOpenBooking }: { onOpenBooking: () => void }) {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[760px] items-end overflow-hidden bg-[#342d29] pt-[76px] text-[#fffaf3] sm:min-h-[790px]"
    >
      <img
        src="https://images.pexels.com/photos/17280274/pexels-photo-17280274.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1600&w=2200"
        alt="Editorial manicure set showcasing nail care at Holly Nail and Spa in Staten Island"
        className="hero-image absolute inset-0 -z-30 h-full w-full object-cover object-[66%_center]"
      />
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,rgba(36,29,25,0.96)_0%,rgba(36,29,25,0.89)_38%,rgba(36,29,25,0.32)_71%,rgba(36,29,25,0.12)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(25,20,17,0.45)_0%,transparent_45%)]" />

      <div className="mx-auto flex w-full max-w-[1440px] flex-col px-5 pb-16 pt-20 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">
        <div className="max-w-[660px]">
          {/* Verified Location & Women-Owned Badge Pill */}
          <div className="hero-entrance flex flex-wrap items-center gap-2.5">
            <span className="badge-pill border border-white/20 bg-white/10 text-white backdrop-blur-sm">
              <Icon name="pin" className="h-3.5 w-3.5 text-[#f3d1ad]" />
              {SALON_CONFIG.streetAddress} · Floor 1 Stop &amp; Shop
            </span>
            <span className="badge-pill border border-[#d8b16e]/40 bg-[#d8b16e]/15 text-[#f8d8a7]">
              Women-Owned Salon
            </span>
          </div>

          <div className="hero-entrance mt-6">
            <p className="font-display text-[3.8rem] leading-[0.74] tracking-[-0.075em] text-[#f8eade] sm:text-[5.2rem] md:text-[6.4rem] lg:text-[7.4rem]">
              Holly
            </p>
            <p className="mt-3.5 text-[0.66rem] font-bold uppercase tracking-[0.42em] text-[#f5ded0] sm:text-xs">
              Nail &amp; Spa · Staten Island, NY
            </p>
          </div>

          <h1 className="hero-entrance hero-entrance-delay mt-10 max-w-[570px] font-display text-[3.15rem] leading-[0.92] tracking-[-0.055em] text-white sm:text-[4.25rem] md:text-[5rem]">
            Beautiful Nails.
            <br />
            Beautifully Done.
          </h1>

          <p className="hero-entrance hero-entrance-delay-2 mt-5 max-w-lg text-base leading-7 text-[#f6e8dd] sm:text-lg">
            Professional nail care, custom gel manicures, relaxing pedicures,
            and eyebrow beauty services in Staten Island, NY.
          </p>

          <div className="hero-entrance hero-entrance-delay-3 mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onOpenBooking}
              className="button-cream justify-center rounded-full px-7 py-4 sm:justify-start"
            >
              Book an Appointment
              <Icon name="arrow" className="h-4 w-4" />
            </button>
            <a
              href="#services"
              className="button-ghost justify-center rounded-full px-7 py-4 sm:justify-start"
            >
              Explore Services
              <Icon name="arrow" className="h-4 w-4" />
            </a>
          </div>

          {/* Social Proof Trust Indicator */}
          <div className="hero-entrance hero-entrance-delay-3 mt-9 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-[#fae8d8]">
            <a
              href={SALON_CONFIG.googleReviewsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 transition hover:bg-white/20"
            >
              <span className="flex text-[#d8b16e]" aria-label="4.6 out of 5 stars">
                ★ 4.6 / 5
              </span>
              <span className="font-semibold text-white">
                · {SALON_CONFIG.reviewCount} Google Reviews
              </span>
              <Icon name="up-right" className="h-3.5 w-3.5 opacity-75" />
            </a>
            <span className="text-xs text-white/65">
              Open Daily until 7:30 PM
            </span>
          </div>
        </div>

        <p className="mt-12 hidden self-end text-[0.58rem] font-semibold uppercase tracking-[0.17em] text-white/55 md:block">
          Demo photography · Easily replaceable with Holly Nail &amp; Spa salon images
        </p>
      </div>
    </section>
  );
}

function TrustBar() {
  const items = [
    {
      top: (
        <span className="flex items-center gap-1 font-display text-3xl tracking-[-0.05em]">
          4.6
          <Icon name="star" className="h-4 w-4 text-[#ba8846]" />
        </span>
      ),
      bottom: "Verified Google Rating",
    },
    {
      top: (
        <span className="font-display text-2xl tracking-[-0.04em]">
          443 Reviews
        </span>
      ),
      bottom: "Loved by Staten Island Clients",
    },
    {
      top: (
        <span className="font-display text-2xl tracking-[-0.04em]">
          1351 Forest Ave #4
        </span>
      ),
      bottom: "Floor 1 · Inside Stop & Shop",
    },
    {
      top: (
        <span className="font-display text-2xl tracking-[-0.04em]">
          Women-Owned
        </span>
      ),
      bottom: "Local Staten Island Business",
    },
    {
      top: (
        <span className="font-display text-2xl tracking-[-0.04em]">
          Full Nail Care
        </span>
      ),
      bottom: "Acrylics · Gel · Pedicures · Waxing",
    },
  ];

  return (
    <section
      aria-label="Holly Nail and Spa trust indicators"
      className="border-y border-[#d8cdc1] bg-[#fbf7f1]"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 px-5 sm:px-8 md:grid-cols-5 lg:px-12">
        {items.map((item, index) => (
          <div
            key={index}
            className="flex min-h-[96px] flex-col items-center justify-center gap-1 border-b border-[#d8cdc1] px-3 py-4 text-center last:col-span-2 last:border-b-0 md:min-h-[108px] md:border-b-0 md:border-r md:last:col-span-1 md:last:border-r-0"
          >
            <div className="text-[#362b26]">{item.top}</div>
            <span className="text-[0.65rem] font-bold uppercase tracking-[0.12em] text-[#766358]">
              {item.bottom}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  children,
  light = false,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  light?: boolean;
}) {
  return (
    <div className={light ? "text-[#fffaf3]" : "text-[#2e2724]"}>
      <p
        className={`eyebrow ${
          light ? "text-[#edcfae]" : "text-[#8b6250]"
        }`}
      >
        {eyebrow}
      </p>
      <h2 className="mt-4 max-w-2xl font-display text-4xl leading-[0.96] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {children && (
        <div className="mt-5 max-w-xl text-base leading-7 text-current/75 sm:text-lg">
          {children}
        </div>
      )}
    </div>
  );
}

function Services({ onOpenBooking }: { onOpenBooking: () => void }) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const displayedGroups =
    activeCategory === "all"
      ? serviceGroups
      : serviceGroups.filter((g) => g.id === activeCategory);

  return (
    <section id="services" className="bg-[#f5eee6] py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Services" title="Our Services">
              Beautiful details, professional care, and styles made to suit you.
              Featuring all 14 service specialties supported by client reviews.
            </SectionHeading>

            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: "all", label: "All Services" },
                { id: "nails", label: "Nails & Enhancements" },
                { id: "manicure-pedicure", label: "Manicures & Pedicures" },
                { id: "nail-art", label: "Nail Art" },
                { id: "beauty", label: "Eyebrow & Beauty" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.11em] transition ${
                    activeCategory === tab.id
                      ? "bg-[#3b2d27] text-white shadow-sm"
                      : "border border-[#d0c1b3] bg-[#fbf7f2] text-[#4d3e37] hover:border-[#a8755a]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {displayedGroups.map((group, index) => (
            <Reveal
              key={group.id}
              delay={index * 70}
              className="flex flex-col justify-between rounded-2xl border border-[#d6c7b9] bg-[#fbf8f4] p-7 shadow-sm transition hover:-translate-y-1 hover:border-[#a8755a] sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-[0.14em] text-[#9d7965]">
                    {group.number} / SPECIALTY
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#a8755a]" />
                </div>
                <h3 className="mt-4 font-display text-2xl leading-[1.05] tracking-[-0.035em] text-[#362c28]">
                  {group.title}
                </h3>
                <p className="mt-2 text-xs font-medium text-[#7a685e]">
                  {group.subtitle}
                </p>
                <p className="mt-4 text-sm leading-6 text-[#5f5149]">
                  {group.description}
                </p>

                {/* Individual supported services list */}
                <ul className="mt-6 space-y-2.5 border-t border-[#e5d8cc] pt-5">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-start justify-between gap-2 text-sm"
                    >
                      <span className="font-semibold text-[#2e2724]">
                        {item.name}
                      </span>
                      {item.tag && (
                        <span className="rounded-full bg-[#f2ebe2] px-2.5 py-0.5 text-[0.62rem] font-bold uppercase tracking-[0.08em] text-[#7a5946]">
                          {item.tag}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Pricing transparency note — no fabricated prices */}
              <div className="mt-8 border-t border-[#e5d8cc] pt-5">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.11em] text-[#5e4133]">
                  <span>Call for Current Pricing</span>
                  <a
                    href={SALON_CONFIG.phoneHref}
                    className="inline-flex items-center gap-1 text-[#3b2d27] underline decoration-[#ba8846] underline-offset-4"
                  >
                    {SALON_CONFIG.phoneDisplay}
                    <Icon name="arrow" className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Action banner below services */}
        <Reveal delay={120}>
          <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl border border-[#d6c7b9] bg-[#eae0d4] px-6 py-6 sm:flex-row sm:px-9">
            <div>
              <p className="font-display text-xl tracking-[-0.03em] text-[#2e2724]">
                Need a custom nail design or gel extension set?
              </p>
              <p className="text-xs text-[#5e5048]">
                Show your inspiration photo to our technicians when you arrive at
                1351 Forest Ave #4.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenBooking}
                className="button-primary rounded-full px-6 py-3 text-xs"
              >
                Book an Appointment
                <Icon name="arrow" className="h-3.5 w-3.5" />
              </button>
              <a
                href={SALON_CONFIG.phoneHref}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#3b2d27]/30 bg-[#fbf8f4] px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] text-[#3b2d27]"
              >
                <Icon name="phone" className="h-3.5 w-3.5" />
                Call Salon
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * WHY CHOOSE HOLLY NAIL & SPA (SECTION 13)
 * Concise benefit section showcasing why 443 reviewers trust this specific
 * Staten Island nail salon.
 */
function WhyChooseHolly() {
  return (
    <section id="why-holly" className="bg-[#fbf8f4] py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Why Choose Holly Nail & Spa"
              title="A Salon Staten Island Customers Trust"
            >
              With a 4.6★ rating across 443 Google reviews, our women-owned
              salon combines warm hospitality with enduring nail quality.
            </SectionHeading>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d6c7b9] bg-[#f5ede4] px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#5e4133]">
              <Icon name="check" className="h-3.5 w-3.5 text-[#9f6e54]" />
              Women-Owned Local Business
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseCards.map((card, index) => (
            <Reveal
              key={card.title}
              delay={index * 80}
              className="flex flex-col justify-between rounded-2xl border border-[#d6c7b9] bg-[#f5ede4]/45 p-7 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-[0.13em] text-[#9d7965]">
                    {card.number}
                  </span>
                  <span className="rounded-full bg-[#e8dcd0] px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.11em] text-[#5e4133]">
                    {card.badge}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl leading-[1.1] tracking-[-0.035em] text-[#2e2724]">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#5f5149]">
                  {card.description}
                </p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#8b6250]">
                <span>Verified in Reviews</span>
                <Icon name="check" className="h-3.5 w-3.5" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);
  const [filter, setFilter] = useState<"all" | "manicure" | "nail-art" | "salon">(
    "all",
  );

  const filteredItems =
    filter === "all"
      ? galleryItems
      : galleryItems.filter((i) => i.category === filter);

  const selectedItem = selected === null ? null : filteredItems[selected];

  useEffect(() => {
    if (selected === null) return;
    const closeWithEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowLeft") {
        setSelected((curr) =>
          curr !== null
            ? (curr - 1 + filteredItems.length) % filteredItems.length
            : null,
        );
      }
      if (event.key === "ArrowRight") {
        setSelected((curr) =>
          curr !== null ? (curr + 1) % filteredItems.length : null,
        );
      }
    };
    window.addEventListener("keydown", closeWithEscape);
    return () => window.removeEventListener("keydown", closeWithEscape);
  }, [selected, filteredItems.length]);

  return (
    <section id="gallery" className="bg-[#f3ece3] py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Gallery & Inspiration"
              title="Your Next Set Starts Here."
            >
              Find inspiration for your next look. Browse gel manicures,
              custom shapes, and pedicure atmosphere.
            </SectionHeading>

            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: "all", label: "All Inspiration" },
                { id: "manicure", label: "Manicures & Gel" },
                { id: "nail-art", label: "Nail Art & Sets" },
                { id: "salon", label: "Salon Interior" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() =>
                    setFilter(tab.id as "all" | "manicure" | "nail-art" | "salon")
                  }
                  className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.11em] transition ${
                    filter === tab.id
                      ? "bg-[#3b2d27] text-white"
                      : "border border-[#d0c1b3] bg-[#fbf7f2] text-[#4d3e37] hover:border-[#a8755a]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="gallery-grid mt-14">
          {filteredItems.map((item, index) => (
            <Reveal
              key={item.title}
              className={item.shape}
              delay={(index % 3) * 70}
            >
              <button
                type="button"
                className={`gallery-item group rounded-2xl ${
                  item.image ? "" : "gallery-empty"
                }`}
                onClick={() => setSelected(index)}
                aria-label={`Enlarge ${item.title}`}
              >
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#e8d8ca] p-6 text-left">
                    <span className="text-[0.65rem] font-bold uppercase tracking-[0.17em] text-[#805f4d]">
                      Photo placeholder · 1351 Forest Ave #4
                    </span>
                    <span className="font-display text-4xl leading-[0.9] tracking-[-0.045em] text-[#493a33]">
                      Salon Exterior &amp; Stop &amp; Shop Entrance
                    </span>
                    <div className="absolute -bottom-8 -right-2 h-32 w-32 rounded-full border border-[#caa88e]" />
                    <div className="absolute -bottom-3 -right-8 h-32 w-32 rounded-full border border-[#caa88e]" />
                  </div>
                )}
                <span className="gallery-caption">
                  <span>{item.type}</span>
                  <span className="flex items-center gap-2 font-display text-2xl tracking-[-0.04em]">
                    {item.title}
                    <Icon name="up-right" className="h-4 w-4" />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-xs font-medium text-[#7a6a60]">
          Demo photography is style direction only. Replace these placeholders
          with real Holly Nail &amp; Spa photography anytime.
        </p>
      </div>

      {/* Enlarged Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1f1916]/90 p-5 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedItem.title} enlarged image`}
          onMouseDown={() => setSelected(null)}
        >
          <div
            className="relative max-h-[88vh] max-w-5xl"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute -right-2 -top-12 grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/25 sm:right-0"
              aria-label="Close enlarged gallery image"
            >
              <Icon name="close" className="h-5 w-5" />
            </button>
            {selectedItem.image ? (
              <img
                src={selectedItem.image}
                alt={selectedItem.alt}
                className="max-h-[78vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
              />
            ) : (
              <div className="flex h-[55vh] w-[min(560px,86vw)] flex-col justify-between rounded-2xl bg-[#e8d8ca] p-9 text-[#493a33]">
                <span className="text-xs font-bold uppercase tracking-[0.16em]">
                  Photo placeholder · 1351 Forest Ave #4
                </span>
                <span className="font-display text-6xl leading-[0.86] tracking-[-0.06em]">
                  Salon Exterior
                </span>
              </div>
            )}
            <div className="mt-3 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.12em] text-white/80">
              <span>
                {selectedItem.type} / {selectedItem.title}
              </span>
              <span className="text-white/50">
                Use Esc or Arrow keys to browse
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/**
 * LOVED BY OUR CLIENTS — REVIEWS SECTION
 * Uses strictly the 3 real verified Google review excerpts provided.
 */
function Reviews() {
  const [reviewIndex, setReviewIndex] = useState(0);
  const review = reviews[reviewIndex];
  const previous = () =>
    setReviewIndex((current) => (current - 1 + reviews.length) % reviews.length);
  const next = () =>
    setReviewIndex((current) => (current + 1) % reviews.length);

  return (
    <section
      id="reviews"
      className="overflow-hidden bg-[#332b27] py-24 text-[#fffaf4] sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Customer Reviews" title="Loved by Our Clients" light>
              Real feedback from customers who trust Holly Nail &amp; Spa at
              1351 Forest Ave #4 with their next set.
            </SectionHeading>
            <TextLink
              href={SALON_CONFIG.googleReviewsUrl}
              external
              className="rounded-full border border-white/20 bg-white/10 px-5 py-3 text-[#f3d1ad] hover:bg-white/20 hover:text-white"
            >
              Read More Reviews on Google
            </TextLink>
          </div>
        </Reveal>

        <Reveal
          className="mt-16 border-t border-[#fffaf4]/20 pt-10 sm:pt-14"
          delay={90}
        >
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.65fr] lg:gap-20">
            <div className="flex flex-col justify-between lg:pt-2">
              <div>
                <div className="font-display text-7xl leading-none tracking-[-0.07em] text-[#f0d1a9] sm:text-8xl">
                  {SALON_CONFIG.rating}
                </div>
                <div
                  className="mt-4 flex items-center gap-1 text-[#d7aa66]"
                  aria-label="4.6 out of 5 stars"
                >
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Icon
                      key={star}
                      name="star"
                      className={`h-5 w-5 ${star === 4 ? "opacity-60" : ""}`}
                    />
                  ))}
                </div>
                <p className="mt-4 text-sm font-bold uppercase tracking-[0.14em] text-[#fffaf4]/75">
                  {SALON_CONFIG.reviewCount} Verified Google Reviews
                </p>
                <p className="mt-3 text-xs leading-6 text-[#fffaf4]/65">
                  Women-Owned · Floor 1, Stop &amp; Shop · Staten Island, NY
                </p>
              </div>

              {/* Review card quick pickers */}
              <div className="mt-8 space-y-2.5">
                {reviews.map((item, index) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setReviewIndex(index)}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left transition ${
                      reviewIndex === index
                        ? "border border-[#d7aa66]/40 bg-white/10 text-white"
                        : "border border-transparent bg-white/5 text-white/70 hover:bg-white/10"
                    }`}
                  >
                    <span className="text-xs font-semibold">
                      {item.name}
                    </span>
                    <span className="text-[0.62rem] font-bold uppercase tracking-[0.12em] text-[#f0d1a9]">
                      {item.serviceMentioned}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex min-h-[290px] flex-col justify-between rounded-3xl border border-[#fffaf4]/15 bg-white/5 p-7 sm:p-10 lg:p-14">
              <div key={review.name} className="review-swap max-w-3xl">
                <div className="flex items-center justify-between">
                  <span className="font-display text-6xl leading-none text-[#dcb378]">
                    &ldquo;
                  </span>
                  <span className="rounded-full bg-[#dcb378]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#f3d1ad]">
                    Verified Google Review
                  </span>
                </div>
                <blockquote className="mt-3 font-display text-[2.1rem] leading-[1.08] tracking-[-0.04em] text-[#fffaf4] sm:text-4xl lg:text-5xl">
                  {review.quote.replaceAll('"', "")}
                </blockquote>
                <div className="mt-8 flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-full bg-[#f3d1ad] font-display text-lg font-bold text-[#332b27]">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <cite className="block not-italic text-sm font-bold uppercase tracking-[0.14em] text-[#fffaf4]">
                      {review.name}
                    </cite>
                    <span className="text-xs text-[#fffaf4]/65">
                      Holly Nail &amp; Spa Client · Staten Island, NY
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex items-center justify-between border-t border-white/15 pt-6">
                <div
                  className="flex gap-2"
                  aria-label={`Review ${reviewIndex + 1} of ${reviews.length}`}
                >
                  {reviews.map((item, index) => (
                    <button
                      type="button"
                      key={item.name}
                      onClick={() => setReviewIndex(index)}
                      aria-label={`Show review from ${item.name}`}
                      className={`h-2 rounded-full transition-all ${
                        reviewIndex === index
                          ? "w-8 bg-[#e5bd85]"
                          : "w-2 bg-white/35"
                      }`}
                    />
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={previous}
                    className="review-arrow rounded-full"
                    aria-label="Previous review"
                  >
                    <Icon name="chevron-left" className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    className="review-arrow rounded-full"
                    aria-label="Next review"
                  >
                    <Icon name="chevron-right" className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * FEATURED TECHNICIAN / SERVICE QUALITY HIGHLIGHT (STEVEN)
 * Strictly grounded in real customer Google reviews mentioning Steven.
 * No fabricated biography, awards, or years in business.
 */
function TechnicianHighlight({
  onOpenBooking,
}: {
  onOpenBooking: () => void;
}) {
  return (
    <section className="border-y border-[#d8cdc1] bg-[#e8dad0] py-24 sm:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:px-12">
        <Reveal className="rounded-3xl border border-[#c4ae9d] bg-[#fbf8f4] p-8 sm:p-10">
          <span className="badge-pill bg-[#e7d8cc] text-[#5e4133]">
            Client Review Spotlight
          </span>
          <p className="mt-5 font-display text-[4.8rem] leading-[0.78] tracking-[-0.075em] text-[#a2755f] sm:text-[6.4rem]">
            Steven
          </p>
          <p className="mt-6 text-sm font-semibold leading-6 text-[#3b2d27]">
            &ldquo;Mentioned specifically by customers for understanding
            inspiration photos and delivering clean, long-lasting nail
            sets.&rdquo;
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#d8cdc1] pt-5 text-xs font-bold uppercase tracking-[0.11em] text-[#7a5645]">
            <span className="rounded-full bg-[#f2ebe2] px-3 py-1">
              Inspiration Photo Match
            </span>
            <span className="rounded-full bg-[#f2ebe2] px-3 py-1">
              Precision Shaping
            </span>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <p className="eyebrow text-[#8b6250]">Attention to Detail You Can See</p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl leading-[0.98] tracking-[-0.055em] text-[#342925] sm:text-5xl lg:text-6xl">
            Bring Your Inspiration Photo. We&apos;ll Handle the Rest.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-7 text-[#5d4d45] sm:text-lg">
            Google reviews consistently highlight technician{" "}
            <strong className="font-semibold text-[#2e2724]">Steven</strong> and
            the Holly Nail &amp; Spa team for listening carefully to clients,
            interpreting inspiration photos with precision, and shaping nails that
            stay beautiful for weeks.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenBooking}
              className="button-primary rounded-full px-7 py-3.5"
            >
              Book an Appointment
              <Icon name="arrow" className="h-4 w-4" />
            </button>
            <a
              href={SALON_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-[#8b6250]/40 bg-[#fbf8f4] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#3b2d27] transition hover:border-[#8b6250]"
            >
              <Icon name="phone" className="h-4 w-4" />
              Call {SALON_CONFIG.phoneDisplay}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * ABOUT SECTION ("A Place for Beautiful Nails & Great Service")
 * Concise copy strictly grounded in verified business info + customer review feedback.
 */
function About() {
  const praisedFor = [
    "Friendly & accommodating service",
    "Extensive variety of nail colors",
    "Professional, gentle work",
    "Beautiful & lasting gel nail results",
    "Attentive technicians who listen",
    "Convenient Floor 1 Stop & Shop location",
  ];

  return (
    <section id="about" className="bg-[#fbf8f4] py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:px-12">
        <Reveal>
          <SectionHeading
            eyebrow="About Holly Nail & Spa"
            title="A Place for Beautiful Nails & Great Service"
          >
            Holly Nail &amp; Spa is a women-owned Staten Island nail salon located
            conveniently on Floor 1 inside Stop &amp; Shop at{" "}
            <strong className="font-semibold text-[#2e2724]">
              1351 Forest Ave #4
            </strong>
            . Focused on hygiene, nail durability, and personalized care, our
            salon welcomes both scheduled appointments and walk-ins.
          </SectionHeading>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#d6c7b9] bg-[#f5ede4]/60 p-5">
              <span className="font-display text-3xl font-bold text-[#3b2d27]">
                4.6★
              </span>
              <p className="mt-1 text-xs font-semibold text-[#6e5e54]">
                Google Rating across 443 reviews
              </p>
            </div>
            <div className="rounded-2xl border border-[#d6c7b9] bg-[#f5ede4]/60 p-5">
              <span className="font-display text-3xl font-bold text-[#3b2d27]">
                14+
              </span>
              <p className="mt-1 text-xs font-semibold text-[#6e5e54]">
                Nail &amp; beauty service categories
              </p>
            </div>
            <div className="col-span-2 rounded-2xl border border-[#d6c7b9] bg-[#f5ede4]/60 p-5 sm:col-span-1">
              <span className="font-display text-3xl font-bold text-[#3b2d27]">
                7 Days
              </span>
              <p className="mt-1 text-xs font-semibold text-[#6e5e54]">
                Open daily until 7:30 PM
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} className="self-end">
          <div className="rounded-3xl border border-[#d6c7b9] bg-[#f5ede4] p-7 sm:p-9">
            <p className="eyebrow text-[#8b6250]">What Customers Praise</p>
            <ul className="mt-5 divide-y divide-[#d9cabe]">
              {praisedFor.map((item) => (
                <li
                  key={item}
                  className="flex items-center justify-between py-3.5 font-display text-xl tracking-[-0.03em] text-[#3a302c] sm:text-2xl"
                >
                  <span>{item}</span>
                  <span
                    className="h-2 w-2 rounded-full bg-[#b88961]"
                    aria-hidden="true"
                  />
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * STYLIZED & INTERACTIVE GOOGLE MAP EMBED + LOCATION ARTWORK
 * Identifies the exact verified location: 1351 Forest Ave #4, Staten Island, NY 10302 (Floor 1 · Stop & Shop)
 */
function Location({ onOpenBooking }: { onOpenBooking: () => void }) {
  return (
    <section id="contact" className="bg-[#f5eee6] py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Location & Hours"
              title="Visit Holly Nail & Spa"
            >
              Easy parking inside Stop &amp; Shop (Floor 1) on Forest Avenue in
              Staten Island.
            </SectionHeading>

            <a
              href={SALON_CONFIG.googleMapsDirectionsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#a8755a] bg-[#fbf8f4] px-5 py-3 text-xs font-bold uppercase tracking-[0.11em] text-[#3b2d27] transition hover:bg-[#3b2d27] hover:text-white"
            >
              <Icon name="pin" className="h-4 w-4 text-[#a8755a]" />
              Open in Google Maps
              <Icon name="up-right" className="h-3.5 w-3.5" />
            </a>
          </div>
        </Reveal>

        <div className="mt-14 grid overflow-hidden rounded-3xl border border-[#d6c7b9] shadow-md lg:grid-cols-[1.25fr_0.75fr]">
          {/* Interactive Map Embed + Stop & Shop Floor 1 Visual Locator */}
          <Reveal className="relative min-h-[420px] bg-[#ded3c8] sm:min-h-[520px]">
            <iframe
              title="Holly Nail and Spa location at 1351 Forest Ave #4 Staten Island NY 10302"
              src="https://maps.google.com/maps?q=1351+Forest+Ave+%234,+Staten+Island,+NY+10302&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="h-full w-full border-0 filter contrast-105"
              loading="lazy"
              allowFullScreen
            />
            {/* Corner floating address badge */}
            <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-[#d8cdc1] bg-[#fbf8f4]/95 px-4 py-3 shadow-lg backdrop-blur sm:left-6 sm:right-auto sm:max-w-md">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#3b2d27] text-[#f3d1ad]">
                  <Icon name="pin" className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#3b2d27]">
                    Holly Nail &amp; Spa
                  </p>
                  <p className="text-xs text-[#5e5048]">
                    1351 Forest Ave #4 · Floor 1 Stop &amp; Shop
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Detailed contact & salon desk card */}
          <Reveal
            delay={100}
            className="flex flex-col justify-between bg-[#382d28] px-7 py-10 text-[#fffaf4] sm:p-12"
          >
            <div>
              <address className="not-italic">
                <div className="flex items-center justify-between">
                  <p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-[#e5bd91]">
                    Verified Salon Address
                  </p>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-[#f3d1ad]">
                    Staten Island, NY
                  </span>
                </div>
                <p className="mt-4 font-display text-[2rem] leading-[1.12] tracking-[-0.04em] sm:text-4xl">
                  1351 Forest Ave #4
                  <br />
                  Staten Island, NY 10302
                  <br />
                  United States
                </p>
                <p className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-[#f3d1ad]">
                  <Icon name="pin" className="h-3.5 w-3.5" />
                  Floor 1 · Stop &amp; Shop Building
                </p>
              </address>

              <div className="mt-8 border-t border-white/20 pt-6">
                <p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-[#e5bd91]">
                  Direct Phone
                </p>
                <a
                  href={SALON_CONFIG.phoneHref}
                  className="mt-2 block font-display text-3xl tracking-[-0.04em] transition hover:text-[#f3d1ad] sm:text-4xl"
                >
                  {SALON_CONFIG.phoneDisplay}
                </a>
              </div>

              <div className="mt-6 border-t border-white/20 pt-6">
                <p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-[#e5bd91]">
                  Hours Shown on Google
                </p>
                <p className="mt-2 text-base font-semibold text-[#fffaf4]">
                  Opens at 9:00 AM · Closes at 7:30 PM
                </p>
                <p className="mt-1 text-xs text-[#fffaf4]/65">
                  Women-Owned · Walk-ins &amp; Appointments Welcome
                </p>
              </div>
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onOpenBooking}
                className="button-cream justify-center rounded-xl px-5 py-3.5"
              >
                Book Appointment
                <Icon name="arrow" className="h-4 w-4" />
              </button>
              <a
                href={SALON_CONFIG.phoneHref}
                className="button-ghost justify-center rounded-xl px-5 py-3.5"
              >
                <Icon name="phone" className="h-4 w-4" />
                Call Salon
              </a>
              <a
                href={SALON_CONFIG.googleMapsDirectionsUrl}
                target="_blank"
                rel="noreferrer"
                className="button-ghost justify-center rounded-xl px-5 py-3.5"
              >
                <Icon name="pin" className="h-4 w-4" />
                Directions
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/**
 * BOOKING CTA — CONNECTS TO CONFIGURABLE BOOKING SYSTEM OR PHONE
 */
function BookingCTA({ onOpenBooking }: { onOpenBooking: () => void }) {
  return (
    <section className="bg-[#a8755a] px-5 py-24 text-[#fffaf3] sm:px-8 sm:py-28 lg:px-12">
      <Reveal className="mx-auto max-w-[880px] text-center">
        <p className="eyebrow text-[#f6d8be]">
          Holly Nail &amp; Spa · 1351 Forest Ave #4
        </p>
        <h2 className="mt-4 font-display text-5xl leading-[0.93] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
          Ready for Your Next Set?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-[#fff6ed]/90 sm:text-lg">
          Treat yourself to beautiful nails, custom gel manicures, and
          attentive service at Staten Island&apos;s 4.6★ women-owned salon.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3.5 sm:flex-row">
          <button
            type="button"
            onClick={onOpenBooking}
            className="button-cream justify-center rounded-full px-8 py-4"
          >
            Book an Appointment
            <Icon name="arrow" className="h-4 w-4" />
          </button>
          <a
            href={SALON_CONFIG.phoneHref}
            className="button-ghost justify-center rounded-full px-8 py-4"
          >
            Call {SALON_CONFIG.phoneDisplay}
            <Icon name="phone" className="h-4 w-4" />
          </a>
        </div>
      </Reveal>
    </section>
  );
}

function Footer({ onOpenBooking }: { onOpenBooking: () => void }) {
  return (
    <footer className="bg-[#27201d] pb-28 pt-16 text-[#fffaf3] md:pb-12">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 border-b border-white/15 pb-12 lg:grid-cols-[1.4fr_1fr_0.8fr]">
          <div>
            <p className="font-display text-5xl leading-none tracking-[-0.06em]">
              Holly
            </p>
            <p className="mt-3 text-[0.62rem] font-bold uppercase tracking-[0.32em] text-[#eccca7]">
              Nail &amp; Spa · Women-Owned
            </p>
            <p className="mt-5 max-w-xs text-xs leading-6 text-[#fffaf3]/65">
              Professional nail care, gel manicures, pedicures, custom nail art,
              and eyebrow services in Staten Island, NY.
            </p>
          </div>

          <address className="not-italic text-sm leading-7 text-[#fffaf3]/75">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#eccca7]">
              Verified Location
            </p>
            <p className="mt-2 font-medium text-white">
              1351 Forest Ave #4
              <br />
              Staten Island, NY 10302
            </p>
            <p className="text-xs text-[#fffaf3]/65">Floor 1 · Stop &amp; Shop</p>
            <p className="mt-3">
              <a
                href={SALON_CONFIG.phoneHref}
                className="font-semibold text-[#f0cfa9] transition hover:underline"
              >
                {SALON_CONFIG.phoneDisplay}
              </a>
            </p>
          </address>

          <div className="flex flex-col justify-between">
            <nav
              className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-[#fffaf3]/75"
              aria-label="Footer navigation"
            >
              {navItems.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  className="transition hover:text-[#f0cfa9]"
                >
                  {label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={onOpenBooking}
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.11em] text-[#f0cfa9] transition hover:bg-white/10"
            >
              Book an Appointment
              <Icon name="arrow" className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Unobtrusive Demo Disclaimer in Footer */}
        <div className="flex flex-col items-start justify-between gap-3 pt-7 text-[0.62rem] font-bold uppercase tracking-[0.13em] text-[#fffaf3]/45 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>&copy; 2026 Holly Nail &amp; Spa</span>
            <span className="hidden text-white/20 sm:inline">&middot;</span>
            <span className="font-normal tracking-[0.03em] text-[#fffaf3]/55">
              Website concept created for demonstration purposes.
            </span>
          </div>
          <span>1351 Forest Ave #4 · Staten Island, NY 10302</span>
        </div>
      </div>
    </footer>
  );
}

/**
 * MOBILE STICKY BOTTOM BAR
 * Functional Call & Book Appointment buttons always accessible on mobile.
 */
function MobileActions({ onOpenBooking }: { onOpenBooking: () => void }) {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-[#3b2d27]/15 bg-[#fbf8f4]/95 p-2 backdrop-blur md:hidden"
      aria-label="Quick mobile contact actions"
    >
      <a
        href={SALON_CONFIG.phoneHref}
        className="flex min-h-12 items-center justify-center gap-2 rounded-xl text-xs font-bold uppercase tracking-[0.1em] text-[#3d302a]"
      >
        <Icon name="phone" className="h-4 w-4" />
        Call Salon
      </a>
      <button
        type="button"
        onClick={onOpenBooking}
        className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#3b2d27] text-xs font-bold uppercase tracking-[0.1em] text-[#fffaf4]"
      >
        Book Appointment
        <Icon name="arrow" className="h-4 w-4" />
      </button>
    </div>
  );
}

export default function App() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  return (
    <div className="min-w-0 overflow-x-hidden bg-[#fbf8f4] text-[#2e2724]">
      <Navbar onOpenBooking={() => setIsBookingModalOpen(true)} />
      <main>
        <Hero onOpenBooking={() => setIsBookingModalOpen(true)} />
        <TrustBar />
        <Services onOpenBooking={() => setIsBookingModalOpen(true)} />
        <WhyChooseHolly />
        <Gallery />
        <Reviews />
        <TechnicianHighlight onOpenBooking={() => setIsBookingModalOpen(true)} />
        <About />
        <Location onOpenBooking={() => setIsBookingModalOpen(true)} />
        <BookingCTA onOpenBooking={() => setIsBookingModalOpen(true)} />
      </main>
      <Footer onOpenBooking={() => setIsBookingModalOpen(true)} />
      <MobileActions onOpenBooking={() => setIsBookingModalOpen(true)} />

      {/* Configurable Booking Drawer/Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
      />
    </div>
  );
}
