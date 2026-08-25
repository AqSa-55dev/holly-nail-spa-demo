import { useEffect, useRef, useState, type ReactNode } from "react";

declare global {
  interface String {
    replaceAll(searchValue: string | RegExp, replaceValue: string): string;
  }
}

const phoneHref = "tel:+13478576858";
const mapsHref =
  "https://www.google.com/maps/dir/?api=1&destination=1351%20Forest%20Ave%20%234%2C%20Staten%20Island%2C%20NY%2010302";
const googleReviewsHref =
  "https://www.google.com/maps/search/?api=1&query=Holly%20Nail%20%26%20Spa%2C%201351%20Forest%20Ave%2C%20Staten%20Island%2C%20NY%2010302";

const navItems = [
  ["Home", "#home"],
  ["Services", "#services"],
  ["Gallery", "#gallery"],
  ["Reviews", "#reviews"],
  ["About", "#about"],
  ["Contact", "#contact"],
] as const;

const services = [
  {
    number: "01",
    title: "Nail Services",
    description: "Nail care with a polished finish and attention to the details.",
  },
  {
    number: "02",
    title: "Gel Manicure",
    description: "A popular service category customers specifically mention in reviews.",
  },
  {
    number: "03",
    title: "Gel Pedicure",
    description: "A highlighted service category for a complete nail care visit.",
  },
  {
    number: "04",
    title: "Eyebrow Services",
    description: "Eyebrow services, including eyebrow waxing, mentioned by customers.",
  },
];

const galleryItems = [
  {
    title: "Nail design photo",
    type: "Style reference",
    image:
      "https://images.pexels.com/photos/17280274/pexels-photo-17280274.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1300&w=900",
    alt: "Editorial manicure in neutral tones used as design direction for the demo",
    shape: "gallery-tall",
  },
  {
    title: "Salon interior photo",
    type: "Style reference",
    image:
      "https://images.pexels.com/photos/6135674/pexels-photo-6135674.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
    alt: "Salon interior used as design direction for the demo",
    shape: "gallery-wide",
  },
  {
    title: "Nail art photo",
    type: "Style reference",
    image:
      "https://images.pexels.com/photos/10420563/pexels-photo-10420563.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=950&w=950",
    alt: "Manicured nails used as design direction for the demo",
    shape: "gallery-square",
  },
  {
    title: "Salon exterior photo",
    type: "Photo placeholder",
    image: "",
    alt: "Placeholder for a Holly Nail and Spa exterior photo",
    shape: "gallery-placeholder",
  },
  {
    title: "Nail care photo",
    type: "Style reference",
    image:
      "https://images.pexels.com/photos/6135675/pexels-photo-6135675.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1100&w=900",
    alt: "Professional manicure appointment used as design direction for the demo",
    shape: "gallery-tall-short",
  },
  {
    title: "Nail color photo",
    type: "Style reference",
    image:
      "https://images.pexels.com/photos/3997384/pexels-photo-3997384.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=850&w=1200",
    alt: "Red manicure used as design direction for the demo",
    shape: "gallery-wide-small",
  },
];

const reviews = [
  {
    quote: '"Another hit on my nails!!! I am absolutely in LOVE with this set."',
    name: "Elizabeth Muniz",
  },
  {
    quote: '"The best nail spot I\'ve been to."',
    name: "Aliza Muniz",
  },
  {
    quote:
      '"Their professional mannerisms and good service and beautiful lasting nails..."',
    name: "Chelsea Koenig",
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
    return <svg {...shared}><path d="M5 12h13" /><path d="m13 6 6 6-6 6" /></svg>;
  }
  if (name === "up-right") {
    return <svg {...shared}><path d="M7 17 17 7" /><path d="M8 7h9v9" /></svg>;
  }
  if (name === "phone") {
    return <svg {...shared}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.77.62 2.63a2 2 0 0 1-.45 2.11L8.01 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.86.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92Z" /></svg>;
  }
  if (name === "pin") {
    return <svg {...shared}><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>;
  }
  if (name === "menu") {
    return <svg {...shared}><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
  }
  if (name === "close") {
    return <svg {...shared}><path d="m6 6 12 12M18 6 6 18" /></svg>;
  }
  if (name === "chevron-left") {
    return <svg {...shared}><path d="m15 18-6-6 6-6" /></svg>;
  }
  if (name === "chevron-right") {
    return <svg {...shared}><path d="m9 18 6-6-6-6" /></svg>;
  }
  if (name === "star") {
    return <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true"><path d="m12 2.8 2.83 5.73 6.32.92-4.57 4.45 1.08 6.29L12 17.21l-5.66 2.98 1.08-6.29-4.57-4.45 6.32-.92L12 2.8Z" /></svg>;
  }
  return null;
}

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} className={`reveal ${visible ? "reveal-visible" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

function TextLink({ href, children, className = "", external = false }: { href: string; children: ReactNode; className?: string; external?: boolean }) {
  return (
    <a href={href} className={`inline-flex items-center gap-2 text-sm font-semibold tracking-[0.01em] transition ${className}`} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
      {children}<Icon name={external ? "up-right" : "arrow"} className="h-4 w-4" />
    </a>
  );
}

function Navbar() {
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
    <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${navTone}`}>
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a href="#home" className="group relative z-20 leading-none" aria-label="Holly Nail and Spa home">
          <span className="block font-display text-[1.48rem] tracking-[-0.045em] sm:text-[1.7rem]">Holly</span>
          <span className="mt-1 block text-[0.57rem] font-bold uppercase tracking-[0.3em] opacity-70">Nail &amp; Spa</span>
        </a>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navItems.map(([label, href]) => <a key={href} href={href} className="nav-link text-[0.72rem] font-bold uppercase tracking-[0.13em]">{label}</a>)}
        </nav>
        <a href={phoneHref} aria-label="Call Holly Nail and Spa to book an appointment" className="button-primary relative z-20 hidden px-5 py-3 text-[0.72rem] lg:inline-flex">Book an Appointment<Icon name="arrow" className="h-4 w-4" /></a>
        <button type="button" className="relative z-20 -mr-2 grid h-11 w-11 place-items-center lg:hidden" aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen((value) => !value)}>
          <Icon name={isMenuOpen ? "close" : "menu"} className="h-5 w-5" />
        </button>
      </div>
      <div className={`overflow-hidden border-t border-current/10 transition-[max-height,opacity] duration-300 lg:hidden ${isMenuOpen ? "max-h-[520px] opacity-100" : "max-h-0 opacity-0"}`}>
        <nav className="mx-auto flex max-w-[1440px] flex-col px-5 pb-7 pt-4 sm:px-8" aria-label="Mobile navigation">
          {navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setIsMenuOpen(false)} className="border-b border-current/10 py-4 text-sm font-semibold">{label}</a>)}
          <a href={phoneHref} onClick={() => setIsMenuOpen(false)} className="button-primary mt-5 justify-center px-5 py-3.5 text-sm">Book an Appointment<Icon name="arrow" className="h-4 w-4" /></a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-[740px] items-end overflow-hidden bg-[#342d29] pt-[76px] text-[#fffaf3] sm:min-h-[760px]">
      <img src="https://images.pexels.com/photos/17280274/pexels-photo-17280274.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1600&w=2200" alt="Elegant neutral manicure used as design direction for the demo" className="hero-image absolute inset-0 -z-30 h-full w-full object-cover object-[66%_center]" />
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,rgba(39,31,27,0.96)_0%,rgba(39,31,27,0.88)_36%,rgba(39,31,27,0.28)_69%,rgba(39,31,27,0.1)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(25,20,17,0.38)_0%,transparent_42%)]" />
      <div className="mx-auto flex w-full max-w-[1440px] flex-col px-5 pb-16 pt-20 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">
        <div className="max-w-[640px]">
          <div className="hero-entrance">
            <p className="font-display text-[4rem] leading-[0.72] tracking-[-0.075em] text-[#f8eade] sm:text-[5.2rem] md:text-[6.6rem] lg:text-[7.7rem]">Holly</p>
            <p className="mt-4 text-[0.68rem] font-bold uppercase tracking-[0.42em] text-[#f5ded0] sm:text-xs">Nail &amp; Spa</p>
          </div>
          <h1 className="hero-entrance hero-entrance-delay mt-12 max-w-[550px] font-display text-[3.25rem] leading-[0.91] tracking-[-0.055em] text-white sm:text-[4.35rem] md:text-[5.15rem]">Beautiful Nails.<br />Beautifully Done.</h1>
          <p className="hero-entrance hero-entrance-delay-2 mt-6 max-w-md text-base leading-7 text-[#f6e8dd] sm:text-lg">Professional nail care and beauty services in Staten Island, NY.</p>
          <div className="hero-entrance hero-entrance-delay-3 mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={phoneHref} aria-label="Call Holly Nail and Spa to book an appointment" className="button-cream justify-center px-6 py-4 sm:justify-start">Book an Appointment<Icon name="arrow" className="h-4 w-4" /></a>
            <a href="#services" className="button-ghost justify-center px-6 py-4 sm:justify-start">Explore Our Services<Icon name="arrow" className="h-4 w-4" /></a>
          </div>
          <div className="hero-entrance hero-entrance-delay-3 mt-9 flex items-center gap-2 text-sm font-medium text-[#fae8d8]"><Icon name="star" className="h-4 w-4 text-[#d8b16e]" /><span>4.6 rating / 443 Google reviews</span></div>
        </div>
        <p className="mt-12 hidden self-end text-[0.6rem] font-semibold uppercase tracking-[0.17em] text-white/55 md:block">Demo photography / replace with Holly salon imagery</p>
      </div>
    </section>
  );
}

function TrustBar() {
  const items = [<><span className="font-display text-3xl tracking-[-0.05em]">4.6</span><Icon name="star" className="h-4 w-4 text-[#ba8846]" /></>, "443 Google Reviews", "Nail Care", "Professional Service", "Staten Island, NY"];
  return <section aria-label="Holly Nail and Spa trust indicators" className="border-y border-[#d8cdc1] bg-[#fbf7f1]"><div className="mx-auto grid max-w-[1440px] grid-cols-2 px-5 sm:px-8 md:grid-cols-5 lg:px-12">{items.map((item, index) => <div key={index} className="flex min-h-[92px] items-center justify-center gap-1.5 border-b border-[#d8cdc1] px-3 text-center text-[0.67rem] font-bold uppercase tracking-[0.125em] text-[#443934] last:col-span-2 last:border-b-0 md:min-h-[104px] md:border-b-0 md:border-r md:last:col-span-1 md:last:border-r-0">{item}</div>)}</div></section>;
}

function SectionHeading({ eyebrow, title, children, light = false }: { eyebrow: string; title: string; children?: ReactNode; light?: boolean }) {
  return <div className={light ? "text-[#fffaf3]" : "text-[#2e2724]"}><p className={`eyebrow ${light ? "text-[#edcfae]" : "text-[#8b6250]"}`}>{eyebrow}</p><h2 className="mt-5 max-w-2xl font-display text-5xl leading-[0.95] tracking-[-0.055em] sm:text-6xl lg:text-7xl">{title}</h2>{children && <div className="mt-6 max-w-xl text-base leading-7 text-current/70 sm:text-lg">{children}</div>}</div>;
}

function Services() {
  return (
    <section id="services" className="bg-[#f5eee6] py-24 sm:py-32"><div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <Reveal><div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end"><SectionHeading eyebrow="Services" title="Our Services">Beauty, care, and attention to detail - all in one place.</SectionHeading><a href={phoneHref} className="text-link w-fit text-[#5e4133]">Call for Current Pricing <Icon name="arrow" className="h-4 w-4" /></a></div></Reveal>
      <div className="mt-16 grid border-l border-t border-[#d9c9bb] sm:grid-cols-2 lg:grid-cols-4">{services.map((service, index) => <Reveal key={service.title} delay={index * 80}><a href={phoneHref} aria-label={`Call Holly Nail and Spa about ${service.title}`} className="service-tile group flex min-h-[280px] flex-col border-b border-r border-[#d9c9bb] p-7 sm:p-8"><span className="text-xs font-bold tracking-[0.12em] text-[#9d7965]">{service.number}</span><div className="mt-auto"><h3 className="font-display text-[2rem] leading-none tracking-[-0.04em] text-[#362c28]">{service.title}</h3><p className="mt-4 max-w-xs text-sm leading-6 text-[#6e6058]">{service.description}</p><span className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.13em] text-[#49342b]">View Services <Icon name="arrow" className="service-arrow h-4 w-4" /></span></div></a></Reveal>)}</div>
    </div></section>
  );
}

function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);
  const selectedItem = selected === null ? null : galleryItems[selected];
  useEffect(() => {
    if (selected === null) return;
    const closeWithEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", closeWithEscape);
    return () => window.removeEventListener("keydown", closeWithEscape);
  }, [selected]);
  return (
    <section id="gallery" className="bg-[#fbf8f4] py-24 sm:py-32"><div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <Reveal><div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"><SectionHeading eyebrow="Gallery" title="Your Next Set Starts Here.">Browse inspiration from the salon and find your next look.</SectionHeading><p className="max-w-[310px] text-xs leading-5 text-[#786a61] lg:text-right">Demo photography is style direction only. Replace these images with Holly Nail &amp; Spa photos before launch.</p></div></Reveal>
      <div className="gallery-grid mt-14">{galleryItems.map((item, index) => <Reveal key={item.title} className={item.shape} delay={(index % 3) * 80}><button type="button" className={`gallery-item group ${item.image ? "" : "gallery-empty"}`} onClick={() => setSelected(index)} aria-label={`Enlarge ${item.title}`}>{item.image ? <img src={item.image} alt={item.alt} loading="lazy" className="h-full w-full object-cover" /> : <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#e8d8ca] p-6 text-left"><span className="text-[0.65rem] font-bold uppercase tracking-[0.17em] text-[#805f4d]">Photo placeholder</span><span className="font-display text-4xl leading-[0.9] tracking-[-0.045em] text-[#493a33]">Salon exterior</span><div className="absolute -bottom-8 -right-2 h-32 w-32 rounded-full border border-[#caa88e]" /><div className="absolute -bottom-3 -right-8 h-32 w-32 rounded-full border border-[#caa88e]" /></div>}<span className="gallery-caption"><span>{item.type}</span><span className="flex items-center gap-2 font-display text-2xl tracking-[-0.04em]">{item.title} <Icon name="up-right" className="h-4 w-4" /></span></span></button></Reveal>)}</div>
    </div>
    {selectedItem && <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1f1916]/90 p-5 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={`${selectedItem.title} enlarged image`} onMouseDown={() => setSelected(null)}><div className="relative max-h-[88vh] max-w-5xl" onMouseDown={(event) => event.stopPropagation()}><button type="button" onClick={() => setSelected(null)} className="absolute -right-2 -top-12 grid h-9 w-9 place-items-center text-white sm:right-0" aria-label="Close enlarged gallery image"><Icon name="close" className="h-6 w-6" /></button>{selectedItem.image ? <img src={selectedItem.image} alt={selectedItem.alt} className="max-h-[80vh] w-auto max-w-full object-contain" /> : <div className="flex h-[60vh] w-[min(560px,86vw)] flex-col justify-between bg-[#e8d8ca] p-9 text-[#493a33]"><span className="text-xs font-bold uppercase tracking-[0.16em]">Photo placeholder</span><span className="font-display text-6xl leading-[0.86] tracking-[-0.06em]">Salon exterior</span></div>}<p className="mt-3 text-center text-xs font-semibold uppercase tracking-[0.12em] text-white/70">{selectedItem.type} / {selectedItem.title}</p></div></div>}
    </section>
  );
}

function Reviews() {
  const [reviewIndex, setReviewIndex] = useState(0);
  const review = reviews[reviewIndex];
  const previous = () => setReviewIndex((current) => (current - 1 + reviews.length) % reviews.length);
  const next = () => setReviewIndex((current) => (current + 1) % reviews.length);
  return (
    <section id="reviews" className="overflow-hidden bg-[#332b27] py-24 text-[#fffaf4] sm:py-32"><div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <Reveal><SectionHeading eyebrow="Reviews" title="Loved by Our Clients" light>Real feedback from customers who trust Holly Nail &amp; Spa with their next set.</SectionHeading></Reveal>
      <Reveal className="mt-16 border-t border-[#fffaf4]/20 pt-9 sm:pt-12" delay={90}><div className="grid gap-11 lg:grid-cols-[0.72fr_1.65fr] lg:gap-20"><div className="lg:pt-2"><div className="font-display text-7xl leading-none tracking-[-0.07em] text-[#f0d1a9] sm:text-8xl">4.6</div><div className="mt-3 flex items-center gap-1 text-[#d7aa66]" aria-label="4.6 out of 5 stars">{[0, 1, 2, 3, 4].map((star) => <Icon key={star} name="star" className={`h-4 w-4 ${star === 4 ? "opacity-55" : ""}`} />)}</div><p className="mt-4 text-xs font-bold uppercase tracking-[0.15em] text-[#fffaf4]/68">443 Google Reviews</p><TextLink href={googleReviewsHref} external className="mt-10 text-[#f3d1ad] hover:text-white">Read More Reviews on Google</TextLink></div><div className="flex min-h-[270px] flex-col justify-between border-l border-[#fffaf4]/20 pl-6 sm:pl-10 lg:pl-16"><div key={review.name} className="review-swap max-w-3xl"><span className="font-display text-6xl leading-none text-[#dcb378]">&ldquo;</span><blockquote className="mt-1 font-display text-[2.2rem] leading-[1.02] tracking-[-0.045em] text-[#fffaf4] sm:text-5xl lg:text-6xl">{review.quote.replaceAll('"', "")}</blockquote><cite className="mt-7 block not-italic text-sm font-bold uppercase tracking-[0.15em] text-[#fffaf4]/70">{review.name}</cite></div><div className="mt-10 flex items-center justify-between"><div className="flex gap-2" aria-label={`Review ${reviewIndex + 1} of ${reviews.length}`}>{reviews.map((item, index) => <button type="button" key={item.name} onClick={() => setReviewIndex(index)} aria-label={`Show review from ${item.name}`} className={`h-1.5 rounded-full transition-all ${reviewIndex === index ? "w-8 bg-[#e5bd85]" : "w-1.5 bg-white/35"}`} />)}</div><div className="flex gap-2"><button type="button" onClick={previous} className="review-arrow" aria-label="Previous review"><Icon name="chevron-left" className="h-5 w-5" /></button><button type="button" onClick={next} className="review-arrow" aria-label="Next review"><Icon name="chevron-right" className="h-5 w-5" /></button></div></div></div></div></Reveal>
    </div></section>
  );
}

function TechnicianHighlight() {
  return <section className="bg-[#e6d7cb] py-24 sm:py-28"><div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:px-12"><Reveal><p className="font-display text-[5.5rem] leading-[0.7] tracking-[-0.075em] text-[#a2755f] sm:text-[7.4rem]">Steven</p><p className="mt-7 text-[0.67rem] font-bold uppercase tracking-[0.16em] text-[#7a5645]">Review-based highlight</p></Reveal><Reveal delay={100}><p className="eyebrow text-[#8b6250]">Customer experience</p><h2 className="mt-5 max-w-2xl font-display text-5xl leading-[0.95] tracking-[-0.055em] text-[#342925] sm:text-6xl">Exceptional Attention to Detail</h2><p className="mt-6 max-w-2xl text-base leading-7 text-[#5d4d45] sm:text-lg">Customers specifically praise Steven&apos;s work, including comments about understanding inspiration photos and consistently delivering impressive nail sets.</p></Reveal></div></section>;
}

function About() {
  const praisedFor = ["Friendly service", "Variety of nail colors", "Professional work", "Beautiful nail results", "Accommodating technicians"];
  return <section id="about" className="bg-[#fbf8f4] py-24 sm:py-32"><div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:px-12"><Reveal><SectionHeading eyebrow="About Holly" title="A Place for Beautiful Nails &amp; Great Service">Holly Nail &amp; Spa is a Staten Island nail salon focused on nail care, beauty services, and customer experience.</SectionHeading></Reveal><Reveal delay={100} className="self-end"><p className="eyebrow text-[#8b6250]">Customers praise</p><ul className="mt-7 border-t border-[#d9cabe]">{praisedFor.map((item) => <li key={item} className="flex items-center justify-between border-b border-[#d9cabe] py-4 font-display text-2xl tracking-[-0.035em] text-[#3a302c]">{item}<span className="h-1.5 w-1.5 rounded-full bg-[#b88961]" aria-hidden="true" /></li>)}</ul></Reveal></div></section>;
}

function MapArtwork() {
  return <div className="map-art relative min-h-[380px] overflow-hidden bg-[#ded3c8] sm:min-h-[510px]" aria-label="Map placeholder for Holly Nail and Spa location" role="img"><div className="map-road map-road-one" /><div className="map-road map-road-two" /><div className="map-road map-road-three" /><div className="map-road map-road-four" /><div className="map-block map-block-one" /><div className="map-block map-block-two" /><div className="map-block map-block-three" /><div className="absolute left-[49%] top-[49%] z-10 -translate-x-1/2 -translate-y-1/2 text-center"><div className="map-pin mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#3b2b24] text-[#f5dbc0] shadow-xl"><Icon name="pin" className="h-6 w-6" /></div><div className="mt-3 whitespace-nowrap bg-[#fbf7f0] px-3 py-2 text-[0.63rem] font-bold uppercase tracking-[0.13em] text-[#493a32] shadow-sm">Holly Nail &amp; Spa</div></div><span className="absolute bottom-5 left-5 text-[0.58rem] font-bold uppercase tracking-[0.16em] text-[#6d5b4f]">Map area / use live Google Map at launch</span></div>;
}

function Location() {
  return <section id="contact" className="bg-[#f5eee6] py-24 sm:py-32"><div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12"><Reveal><SectionHeading eyebrow="Location" title="Visit Holly Nail &amp; Spa" /></Reveal><div className="mt-14 grid lg:grid-cols-[1.2fr_0.8fr]"><Reveal><MapArtwork /></Reveal><Reveal delay={100} className="bg-[#382d28] px-7 py-10 text-[#fffaf4] sm:p-12"><address className="not-italic"><p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-[#e5bd91]">Salon address</p><p className="mt-5 font-display text-[2.2rem] leading-[1.05] tracking-[-0.045em] sm:text-5xl">1351 Forest Ave #4<br />Staten Island, NY 10302<br />United States</p><p className="mt-7 text-sm text-[#fffaf4]/70">Floor 1 / Stop &amp; Shop</p></address><div className="mt-10 border-t border-white/20 pt-7"><p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-[#e5bd91]">Call the salon</p><a href={phoneHref} className="mt-3 block font-display text-3xl tracking-[-0.04em] transition hover:text-[#f3d1ad] sm:text-4xl">+1 347-857-6858</a></div><div className="mt-8 border-t border-white/20 pt-7"><p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-[#e5bd91]">Hours</p><p className="mt-3 text-lg text-[#fffaf4]">Open until 7:30 PM</p></div><div className="mt-10 flex flex-col gap-3 sm:flex-row"><a href={phoneHref} className="button-cream justify-center px-5 py-3.5"><Icon name="phone" className="h-4 w-4" />Call the Salon</a><a href={mapsHref} target="_blank" rel="noreferrer" className="button-ghost justify-center px-5 py-3.5"><Icon name="pin" className="h-4 w-4" />Get Directions</a></div></Reveal></div></div></section>;
}

function BookingCTA() {
  return <section className="bg-[#a8755a] px-5 py-24 text-[#fffaf3] sm:px-8 sm:py-28 lg:px-12"><Reveal className="mx-auto max-w-[870px] text-center"><p className="eyebrow text-[#f6d8be]">Holly Nail &amp; Spa</p><h2 className="mt-5 font-display text-6xl leading-[0.91] tracking-[-0.065em] sm:text-7xl lg:text-8xl">Ready for Your Next Set?</h2><p className="mx-auto mt-6 max-w-xl text-base leading-7 text-[#fff6ed]/85 sm:text-lg">Treat yourself to beautiful nails and professional service in Staten Island.</p><div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row"><a href={phoneHref} className="button-cream justify-center px-6 py-4">Book an Appointment <Icon name="arrow" className="h-4 w-4" /></a><a href={phoneHref} className="button-ghost justify-center px-6 py-4">Call +1 347-857-6858 <Icon name="phone" className="h-4 w-4" /></a></div></Reveal></section>;
}

function Footer() {
  return <footer className="bg-[#27201d] pb-24 pt-16 text-[#fffaf3] md:pb-10"><div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12"><div className="grid gap-12 border-b border-white/15 pb-12 lg:grid-cols-[1.3fr_1fr_0.7fr]"><div><p className="font-display text-5xl leading-none tracking-[-0.06em]">Holly</p><p className="mt-3 text-[0.62rem] font-bold uppercase tracking-[0.32em] text-[#eccca7]">Nail &amp; Spa</p></div><address className="not-italic text-sm leading-6 text-[#fffaf3]/70">1351 Forest Ave #4, Staten Island, NY 10302<br /><a href={phoneHref} className="transition hover:text-[#f0cfa9]">+1 347-857-6858</a></address><nav className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-[#fffaf3]/70" aria-label="Footer navigation">{navItems.filter(([label]) => label !== "About").map(([label, href]) => <a key={href} href={href} className="transition hover:text-[#f0cfa9]">{label}</a>)}</nav></div><div className="flex flex-col items-start justify-between gap-2.5 pt-7 text-[0.62rem] font-bold uppercase tracking-[0.13em] text-[#fffaf3]/45 sm:flex-row sm:items-center"><div className="flex flex-wrap items-center gap-x-3 gap-y-1"><span>&copy; 2026 Holly Nail &amp; Spa</span><span className="hidden text-white/20 sm:inline">&middot;</span><span className="font-normal tracking-[0.03em] text-[#fffaf3]/55">Website concept created for demonstration purposes.</span></div><span>Staten Island, NY</span></div></div></footer>;
}

function MobileActions() {
  return <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-[#3b2d27]/15 bg-[#fbf8f4]/95 p-2 backdrop-blur md:hidden"><a href={phoneHref} className="flex min-h-12 items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#3d302a]"><Icon name="phone" className="h-4 w-4" />Call</a><a href={phoneHref} className="flex min-h-12 items-center justify-center gap-2 bg-[#3b2d27] text-xs font-bold uppercase tracking-[0.1em] text-[#fffaf4]">Book <Icon name="arrow" className="h-4 w-4" /></a></div>;
}

export default function App() {
  return <div className="min-w-0 overflow-x-hidden bg-[#fbf8f4] text-[#2e2724]"><Navbar /><main><Hero /><TrustBar /><Services /><Gallery /><Reviews /><TechnicianHighlight /><About /><Location /><BookingCTA /></main><Footer /><MobileActions /></div>;
}