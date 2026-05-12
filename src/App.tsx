import { useState, useEffect, useRef } from "react";

/* ════════════════════════════════════════════════════════
   DATA
════════════════════════════════════════════════════════ */
const services = [
  {
    icon: "🪡",
    title: "Aari Work",
    subtitle: "Our Crown Jewel",
    desc: "Breathtaking crewel embroidery using a traditional hooked needle. Peacock motifs, florals, zari work — every stitch is a brushstroke of artistry on your fabric.",
    badge: "★ Signature",
    tags: ["Peacock Motifs", "Floral Designs", "Zari Thread", "Border Work", "Bridal"],
    accent: "#C41E3A",
    glow: "#C41E3A60",
    img: "/images/aari-work-2.jpg",
  },
  {
    icon: "✂️",
    title: "Blouse Stitching",
    subtitle: "Tailored to Perfection",
    desc: "Custom-stitched blouses built around your exact measurements. Send your reference design or choose from our collection — crafted to fit like a dream.",
    badge: "👗 Custom",
    tags: ["Neck Patterns", "Back Designs", "Sleeve Work", "Perfect Fit"],
    accent: "#6B21A8",
    glow: "#6B21A860",
    img: "/images/bridal-blouse.jpg",
  },
  {
    icon: "🪢",
    title: "Fall & Biding",
    subtitle: "Neat & Timeless",
    desc: "Professional fall stitching and biding for your precious sarees. Handled with immense care — every edge finished with precision and durability.",
    badge: "🎀 Saree Care",
    tags: ["Running Fall", "Biding", "Lace Attach", "Paithani Care"],
    accent: "#B45309",
    glow: "#B4530960",
    img: "/images/fall-biding.jpg",
  },
];

const steps = [
  { n: "01", icon: "📲", title: "Reach Out", desc: "WhatsApp or call us with your idea." },
  { n: "02", icon: "🖼️", title: "Share Design", desc: "Send us your reference image OR pick from our design collection." },
  { n: "03", icon: "📐", title: "Measurements", desc: "Share your fabric and measurements with us." },
  { n: "04", icon: "🪡", title: "We Craft", desc: "Our skilled hands work the magic stitch by stitch." },
  { n: "05", icon: "🎁", title: "Delivered!", desc: "Your masterpiece delivered to your door." },
];

const testimonials = [
  { name: "Priya Deshmukh", city: "Pune", rating: 5, tag: "Wedding Blouse", review: "Rohini tai's aari work on my wedding blouse was simply outstanding! Everyone at the wedding asked about it. The peacock design was beyond my expectations. Pure art!" },
  { name: "Sunita Kulkarni", city: "Nashik", rating: 5, tag: "Aari + Fall", review: "I sent a reference photo from Instagram and she recreated it PERFECTLY on my silk blouse. The fall stitching on my Paithani was also done so neatly. Highly recommend!" },
  { name: "Meena Joshi", city: "Mumbai", rating: 5, tag: "5yr Customer", review: "Been going to Rohini tai for 5 years. She understands exactly what you want without too many explanations. Her aari work is unmatched. Real gem she is!" },
  { name: "Kavita Patil", city: "Aurangabad", rating: 5, tag: "Festival Blouse", review: "Ordered an aari work blouse for Ganeshotsav. She delivered before the deadline with such intricate work. Golden thread on maroon silk was absolutely divine!" },
];

const faqs = [
  { q: "Do you sketch or create original designs?", a: "No — we do not sketch or create original designs. You can either send us a reference (photo, Instagram image, etc.) OR choose from our available design collection. We'll craft it beautifully on your fabric!" },
  { q: "What exactly is Aari Work?", a: "Aari work is a traditional Indian embroidery using a hooked needle to create intricate patterns with silk, zari or cotton threads. It's a centuries-old craft seen on blouses, sarees, and lehengas. We've mastered it over 10+ years!" },
  { q: "How do I place an order?", a: "Simply WhatsApp or call us. Share your design reference or ask to see our collection, then provide your fabric and measurements. We'll handle the rest!" },
  { q: "How long does delivery take?", a: "Blouse stitching: 3–5 days · Aari work (design-dependent): 7–15 days · Fall & Biding: 2–3 days. Rush orders can be accommodated — just ask!" },
  { q: "Do you offer home delivery?", a: "Yes! Local customers get hand delivery. Outstation customers receive their order via courier. Shipping charges apply for outstation." },
  { q: "What fabrics do you work on?", a: "All types — silk, georgette, cotton, net, chiffon, velvet and more. For aari work, we recommend silk or satin for the most stunning results." },
];

const galleryItems = [
  { img: "/images/aari-hero.jpg", label: "Peacock Aari Work", tag: "Aari" },
  { img: "/images/bridal-blouse.jpg", label: "Bridal Blouse", tag: "Blouse" },
  { img: "/images/aari-work-2.jpg", label: "Thread Craft", tag: "Aari" },
  { img: "/images/fall-biding.jpg", label: "Saree Fall Work", tag: "Fall" },
  { img: "https://images.pexels.com/photos/32677033/pexels-photo-32677033.jpeg?auto=compress&cs=tinysrgb&w=600", label: "Bridal Embroidery", tag: "Aari" },
  { img: "https://images.pexels.com/photos/8710793/pexels-photo-8710793.jpeg?auto=compress&cs=tinysrgb&w=600", label: "Silk Saree Finish", tag: "Fall" },
  { img: "/images/aari-closeup.jpg", label: "Aari Detail", tag: "Aari" },
  { img: "/images/blouse-work.jpg", label: "Designer Blouse", tag: "Blouse" },
];

/* ════════════════════════════════════════════════════════
   MAIN APP
════════════════════════════════════════════════════════ */
export default function App() {
  const [tab, setTab] = useState("All");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setVisibleSections((p) => new Set([...p, e.target.id])); }),
      { threshold: 0.15 }
    );
    document.querySelectorAll("[data-animate]").forEach((el) => observerRef.current?.observe(el));
    return () => observerRef.current?.disconnect();
  }, []);

  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial((p) => (p + 1) % testimonials.length), 4000);
    return () => clearInterval(t);
  }, []);

  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };
  const filtered = tab === "All" ? galleryItems : galleryItems.filter((g) => g.tag === tab);
  const isVisible = (id: string) => visibleSections.has(id);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);

    try {
      const response = await fetch("https://formspree.io/f/xwvyyybv", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setIsSuccess(true);
        // Reset after 5 seconds
        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        alert("Oops! There was a problem submitting your form");
      }
    } catch (error) {
      alert("Oops! There was a problem submitting your form");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#0C0005] text-white overflow-x-hidden" style={{ fontFamily: "'Poppins', sans-serif" }}>

      {/* ════ SEO SCHEMA (JSON-LD) ════ */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "Rohini Fashion",
          "description": "Maharashtrian home-based fashion studio specializing in Aari Work embroidery, blouse stitching and saree fall biding with 10+ years of experience.",
          "url": "https://rohini-fashion.in",
          "telephone": "+91-99999-99999",
          "address": { "@type": "PostalAddress", "addressRegion": "Maharashtra", "addressCountry": "IN" },
          "priceRange": "₹₹",
          "serviceType": ["Aari Work", "Blouse Stitching", "Fall and Biding"],
          "aggregateRating": { "@type": "AggregateRating", "ratingValue": "5", "reviewCount": "500" }
        })
      }} />

      {/* ═══════════════════════════════
          ANIMATED BACKGROUND PARTICLES
      ═══════════════════════════════ */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <div key={i} className="particle absolute rounded-full opacity-0"
            style={{
              width: `${2 + Math.random() * 4}px`, height: `${2 + Math.random() * 4}px`,
              left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`,
              background: i % 3 === 0 ? "#FFD700" : i % 3 === 1 ? "#C41E3A" : "#FF69B4",
              animation: `particleFloat ${4 + Math.random() * 8}s ${Math.random() * 5}s infinite ease-in-out`,
            }} />
        ))}
      </div>

      {/* ═══════════════════════════════
          NAVBAR
      ═══════════════════════════════ */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrollY > 80 ? "py-2 bg-[#0C0005]/95 backdrop-blur-xl border-b border-[#FFD700]/10 shadow-[0_4px_30px_#FFD70020]" : "py-5 bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-5 flex items-center justify-between">

          {/* Logo */}
          <button onClick={() => scrollTo("home")} className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 flex-shrink-0">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#FFD700] via-[#FFA500] to-[#C41E3A] animate-spin-slow opacity-80" />
              <div className="absolute inset-[2px] rounded-full bg-[#0C0005] flex items-center justify-center overflow-hidden border border-[#FFD700]/20">
                <img src="/images/mainlogo.svg" alt="Rohini Fashion Logo" className="w-full h-full object-cover rounded-full" />
              </div>
            </div>
            <div>
              <div className="font-bold text-[#FFD700] text-lg leading-tight tracking-widest" style={{ fontFamily: "'Rozha One', serif" }}>ROHINI</div>
              <div className="text-[10px] text-[#FFA500]/70 tracking-[4px] uppercase -mt-0.5">Fashion</div>
            </div>
          </button>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {[["home", "Home"], ["services", "Services"], ["gallery", "Gallery"], ["about", "About"], ["contact", "Contact"]].map(([id, label]) => (
              <button key={id} onClick={() => scrollTo(id)} className="relative text-sm text-[#FFE0A0]/70 hover:text-[#FFD700] transition-colors duration-300 group tracking-wide">
                {label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#FFD700] group-hover:w-full transition-all duration-300" />
              </button>
            ))}
            <button onClick={() => scrollTo("contact")} className="relative overflow-hidden bg-gradient-to-r from-[#C41E3A] to-[#FFD700] text-[#0C0005] text-xs font-bold px-5 py-2.5 rounded-full group hover:scale-105 transition-transform shadow-[0_0_20px_#FFD70040]">
              <span className="relative z-10">Book Now ✨</span>
            </button>
          </div>

          {/* Mobile Toggle */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden w-10 h-10 flex flex-col justify-center gap-1.5 items-center">
            <span className={`block w-6 h-0.5 bg-[#FFD700] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-[#FFD700] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-[#FFD700] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-500 overflow-hidden ${menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
          <div className="bg-[#0C0005]/98 backdrop-blur-xl border-t border-[#FFD700]/10 px-6 py-4 space-y-1">
            {[["home", "🏠 Home"], ["services", "🪡 Services"], ["gallery", "🎨 Gallery"], ["about", "💛 About"], ["contact", "📱 Contact"]].map(([id, label]) => (
              <button key={id} onClick={() => scrollTo(id)} className="block w-full text-left py-3 text-[#FFE0A0] border-b border-[#FFD700]/10 text-sm">{label}</button>
            ))}
            <button onClick={() => scrollTo("contact")} className="w-full mt-3 bg-gradient-to-r from-[#C41E3A] to-[#FFD700] text-[#0C0005] font-bold py-3 rounded-full text-sm">✨ Book Now</button>
          </div>
        </div>
      </nav>

      {/* ═══════════════════════════════
          HERO SECTION
      ═══════════════════════════════ */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">

        {/* Hero BG */}
        <div className="absolute inset-0">
          <img src="/images/hero-bg.jpg" alt="Rohini Fashion Aari Work Background" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0C0005]/60 via-[#0C0005]/40 to-[#0C0005]" />
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 40%, #C41E3A18 0%, transparent 70%)" }} />
        </div>

        {/* Giant mandala decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none">
          <img src="/images/mandala-gold.png" alt="" className="w-[700px] h-[700px] opacity-[0.07] animate-spin-slow" style={{ animationDuration: "60s" }} />
        </div>

        {/* Glowing orbs */}
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full opacity-20 blur-3xl" style={{ background: "radial-gradient(circle, #C41E3A, transparent)" }} />
        <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full opacity-15 blur-3xl" style={{ background: "radial-gradient(circle, #FFD700, transparent)" }} />
        <div className="absolute top-1/3 right-1/4 w-40 h-40 rounded-full opacity-10 blur-2xl" style={{ background: "radial-gradient(circle, #FF69B4, transparent)" }} />

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto pt-24">

          {/* Top badge */}
          <div className="inline-flex items-center gap-3 mb-8 hero-fade-in" style={{ animationDelay: "0.1s" }}>
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-[#FFD700]" />
            <span className="text-[#FFD700] text-xs tracking-[5px] uppercase font-medium">Maharashtrian Artisan · Est. 2014</span>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-[#FFD700]" />
          </div>

          {/* Main title */}
          <div className="hero-fade-in relative mb-2" style={{ animationDelay: "0.2s" }}>
            <h1 className="text-7xl md:text-9xl lg:text-[10rem] font-black leading-none tracking-tight" style={{ fontFamily: "'Rozha One', serif" }}>
              <span className="block" style={{
                background: "linear-gradient(135deg, #FFD700 0%, #FFA500 30%, #FF6B35 60%, #C41E3A 100%)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                filter: "drop-shadow(0 0 40px #FFD70060)",
              }}>
                Rohini
              </span>
            </h1>
            {/* Glitch-style decorative letters */}
            <div className="absolute inset-0 text-7xl md:text-9xl lg:text-[10rem] font-black leading-none tracking-tight opacity-10 blur-sm" style={{ fontFamily: "'Rozha One', serif", color: "#FFD700", transform: "translate(-2px, 2px)" }} aria-hidden>Rohini</div>
          </div>

          <h2 className="hero-fade-in font-light text-3xl md:text-5xl tracking-[12px] uppercase text-[#FFA500]/80 mb-2" style={{ animationDelay: "0.3s", fontFamily: "'Playfair Display', serif", fontStyle: "italic" }}>
            Fashion
          </h2>

          {/* Ornamental divider */}
          <div className="hero-fade-in flex items-center justify-center gap-4 my-8" style={{ animationDelay: "0.4s" }}>
            <div className="h-px flex-1 max-w-[80px]" style={{ background: "linear-gradient(to right, transparent, #FFD700)" }} />
            <div className="flex gap-2 text-[#FFD700] text-sm">✦ 🪡 ✦</div>
            <div className="h-px flex-1 max-w-[80px]" style={{ background: "linear-gradient(to left, transparent, #FFD700)" }} />
          </div>

          {/* Subtitle */}
          <p className="hero-fade-in text-[#FFE8C0]/80 text-base md:text-xl max-w-2xl mx-auto leading-relaxed mb-3" style={{ animationDelay: "0.5s" }}>
            Where <em className="text-[#FFD700] not-italic font-semibold">tradition</em> is stitched into every thread &amp; <em className="text-[#FFA500] not-italic font-semibold">creativity</em> blooms in every motif
          </p>
          <p className="hero-fade-in text-[#FFA500]/60 text-sm max-w-lg mx-auto mb-12 tracking-wide" style={{ animationDelay: "0.6s" }}>
            Specialising in <strong className="text-[#FFD700]">Aari Embroidery</strong> · Blouse Stitching · Fall &amp; Biding
          </p>

          {/* CTA Buttons */}
          <div className="hero-fade-in flex flex-col sm:flex-row items-center justify-center gap-4 mb-16" style={{ animationDelay: "0.7s" }}>
            <a href="https://wa.me/919892951411?text=Hello%20Rohini%20Fashion!" className="group relative overflow-hidden rounded-full px-8 py-4 font-bold text-base text-[#0C0005] transition-all duration-300 hover:scale-105 shadow-[0_0_40px_#FFD70080]" style={{ background: "linear-gradient(135deg, #FFD700, #FFA500, #C41E3A)" }}>
              <span className="relative z-10 flex items-center gap-2">💬 WhatsApp Us <span className="group-hover:translate-x-1 transition-transform inline-block">→</span></span>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
            </a>
            <button onClick={() => scrollTo("gallery")} className="group rounded-full px-8 py-4 font-semibold text-base text-[#FFD700] border border-[#FFD700]/40 hover:border-[#FFD700] hover:bg-[#FFD700]/10 transition-all duration-300 backdrop-blur-sm">
              🎨 Explore Our Work
            </button>
          </div>

          {/* Stats Row */}
          <div className="hero-fade-in grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto" style={{ animationDelay: "0.8s" }}>
            {[
              { val: "10+", sub: "Years Experience", icon: "⏳" },
              { val: "500+", sub: "Happy Customers", icon: "💛" },
              { val: "3", sub: "Craft Specialties", icon: "🪡" },
              { val: "100%", sub: "Handcrafted", icon: "🤍" },
            ].map((s) => (
              <div key={s.sub} className="stat-card group relative rounded-2xl border border-[#FFD700]/10 p-4 text-center hover:border-[#FFD700]/40 transition-all duration-300 cursor-default" style={{ background: "rgba(255,215,0,0.03)" }}>
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "radial-gradient(circle at center, #FFD70010, transparent)" }} />
                <div className="text-2xl mb-1">{s.icon}</div>
                <div className="text-2xl font-black text-[#FFD700]" style={{ fontFamily: "'Rozha One', serif" }}>{s.val}</div>
                <div className="text-[10px] text-[#FFE0A0]/50 tracking-widest uppercase mt-0.5">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-[#FFD700]/40 text-[10px] tracking-widest uppercase">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-[#FFD700]/60 to-transparent animate-pulse" />
        </div>
      </section>

      {/* ═══════════════════════════════
          MARQUEE TICKER
      ═══════════════════════════════ */}
      <div className="relative py-4 overflow-hidden border-y border-[#FFD700]/20" style={{ background: "linear-gradient(90deg, #1A0008, #2D0015, #1A0008)" }}>
        <div className="absolute inset-0 opacity-30" style={{ background: "repeating-linear-gradient(90deg, transparent, transparent 20px, #FFD70008 20px, #FFD70008 21px)" }} />
        <div className="flex ticker-scroll whitespace-nowrap">
          {[...Array(4)].map((_, k) => (
            <span key={k} className="inline-flex items-center text-sm font-medium text-[#FFD700] tracking-widest mx-0 flex-shrink-0">
              {["🌸 AARI WORK", "✦ BLOUSE STITCHING", "✦ FALL & BIDING", "✦ 10+ YEARS EXPERIENCE", "✦ MAHARASHTRIAN ARTISAN", "✦ ROHINI FASHION", "✦ HANDCRAFTED WITH LOVE", "✦ PUNE, MAHARASHTRA"].map((t, j) => (
                <span key={j} className="mx-6">{t}</span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════
          SERVICES SECTION
      ═══════════════════════════════ */}
      <section id="services" className="py-28 px-4 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #0C0005 0%, #150008 100%)" }}>

        {/* Bg decoration */}
        <div className="absolute top-0 left-0 w-1/2 h-full opacity-5 pointer-events-none" style={{ background: "radial-gradient(ellipse at 0% 50%, #C41E3A, transparent 70%)" }} />
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none" style={{ background: "radial-gradient(ellipse at 100% 50%, #FFD700, transparent 70%)" }} />

        <div className="max-w-7xl mx-auto">

          {/* Section Header */}
          <div id="sec-services" data-animate className={`text-center mb-20 transition-all duration-1000 ${isVisible("sec-services") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-[#FFD700]/40" />
              <span className="text-[#FFD700] text-xs tracking-[6px] uppercase">What We Do</span>
              <div className="h-px w-12 bg-[#FFD700]/40" />
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-white mb-4" style={{ fontFamily: "'Rozha One', serif" }}>
              Our{" "}
              <span style={{ background: "linear-gradient(135deg, #FFD700, #FFA500, #C41E3A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Specialties
              </span>
            </h2>
            <p className="text-[#FFE0A0]/50 max-w-lg mx-auto text-sm leading-relaxed">
              Crafted with love by skilled hands — every piece is a testament to Maharashtrian artisan tradition
            </p>
          </div>

          {/* Service Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {services.map((svc, i) => (
              <div key={i} id={`svc-${i}`} data-animate
                className={`group relative rounded-3xl overflow-hidden cursor-default transition-all duration-1000 hover:-translate-y-3 ${isVisible(`svc-${i}`) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}`}
                style={{ transitionDelay: `${i * 150}ms` }}>

                {/* Card bg */}
                <div className="absolute inset-0" style={{ background: `linear-gradient(145deg, #1A0008 0%, #0C0005 100%)` }} />
                <div className="absolute inset-0 rounded-3xl border border-white/5 group-hover:border-white/10 transition-colors duration-300" />

                {/* Glow on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" style={{ background: `radial-gradient(circle at 50% 0%, ${svc.glow} 0%, transparent 60%)` }} />

                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img src={svc.img} alt={svc.title} className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, transparent 30%, #0C0005 100%)` }} />
                  {/* Badge */}
                  <div className="absolute top-4 left-4 text-xs font-bold px-3 py-1.5 rounded-full" style={{ background: `linear-gradient(135deg, ${svc.accent}CC, ${svc.accent}88)`, backdropFilter: "blur(8px)", border: `1px solid ${svc.accent}60` }}>
                    {svc.badge}
                  </div>
                  {/* Icon */}
                  <div className="absolute bottom-4 right-4 w-12 h-12 rounded-2xl flex items-center justify-center text-2xl" style={{ background: `${svc.accent}30`, border: `1px solid ${svc.accent}60`, backdropFilter: "blur(8px)" }}>
                    {svc.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="relative p-7">
                  <div className="text-xs font-medium mb-1 tracking-widest uppercase" style={{ color: svc.accent }}>{svc.subtitle}</div>
                  <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>{svc.title}</h3>
                  <div className="h-px mb-4 rounded-full w-12 transition-all duration-300 group-hover:w-24" style={{ background: `linear-gradient(to right, ${svc.accent}, transparent)` }} />
                  <p className="text-[#FFE0A0]/60 text-sm leading-relaxed mb-5">{svc.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {svc.tags.map((t) => (
                      <span key={t} className="text-[10px] px-2.5 py-1 rounded-full border" style={{ color: svc.accent, borderColor: `${svc.accent}40`, background: `${svc.accent}10` }}>✦ {t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ── AARI WORK SPOTLIGHT ── */}
          <div id="aari-spot" data-animate className={`relative rounded-[2rem] overflow-hidden transition-all duration-1000 ${isVisible("aari-spot") ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}>

            {/* BG layers */}
            <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, #1A0008 0%, #2D0010 50%, #1A0008 100%)" }} />
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, #FFD700 0%, transparent 50%), radial-gradient(circle at 80% 50%, #C41E3A 0%, transparent 50%)" }} />

            {/* Grid pattern overlay */}
            <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "linear-gradient(#FFD700 1px, transparent 1px), linear-gradient(90deg, #FFD700 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

            <div className="relative grid md:grid-cols-2 min-h-[480px]">
              {/* Left: image */}
              <div className="relative overflow-hidden min-h-[280px] md:min-h-0 order-2 md:order-1">
                <img src="/images/aari-work-2.jpg" alt="Aari Work Embroidery" className="w-full h-full object-cover opacity-70" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to right, transparent 40%, #1A0008 100%)" }} />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #1A0008 0%, transparent 40%)" }} />

                {/* Floating badges on image */}
                <div className="absolute top-6 left-6 animate-float">
                  <div className="bg-[#FFD700] text-[#0C0005] text-xs font-black px-4 py-2 rounded-full shadow-[0_0_20px_#FFD70060]">
                    🏆 10+ Years of Mastery
                  </div>
                </div>
                <div className="absolute bottom-6 left-6 animate-float" style={{ animationDelay: "1s" }}>
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs px-4 py-2 rounded-full">
                    ⭐ Signature Craft
                  </div>
                </div>
              </div>

              {/* Right: text */}
              <div className="relative p-10 md:p-14 flex flex-col justify-center order-1 md:order-2">
                <div className="inline-flex items-center gap-2 mb-5 w-fit px-4 py-1.5 rounded-full text-xs tracking-widest font-semibold border" style={{ color: "#FFD700", borderColor: "#FFD70030", background: "#FFD70010" }}>
                  ⭐ OUR SIGNATURE SPECIALTY
                </div>
                <h3 className="text-5xl md:text-6xl font-black mb-3 leading-none" style={{ fontFamily: "'Rozha One', serif", background: "linear-gradient(135deg, #FFD700, #FFA500)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  Aari Work
                </h3>
                <p className="text-[#FFA500]/80 text-lg mb-6 italic" style={{ fontFamily: "'Playfair Display', serif" }}>
                  — The art of weaving stories with thread
                </p>
                <p className="text-[#FFE8C0]/70 text-sm leading-relaxed mb-8">
                  Aari work is a centuries-old Indian embroidery craft using a hooked needle to create{" "}
                  <strong className="text-[#FFD700]">intricate, breathtaking patterns</strong> on fabric.
                  Peacocks, florals, paisleys — each design is a living heirloom.
                  <br /><br />
                  Rohini tai has spent{" "}
                  <strong className="text-[#FFA500]">10+ dedicated years</strong> perfecting this ancient craft,
                  making it the heartbeat of Rohini Fashion.
                </p>
                <div className="grid grid-cols-2 gap-2 mb-8">
                  {["Peacock Designs", "Bridal Blouses", "Festival Wear", "Zari Thread Work", "Silk Fabric", "Custom Patterns"].map((t) => (
                    <div key={t} className="flex items-center gap-2 text-[#FFE0A0]/70 text-xs">
                      <span className="w-4 h-4 rounded-full bg-[#FFD700]/20 flex items-center justify-center text-[#FFD700] text-[10px]">✦</span>
                      {t}
                    </div>
                  ))}
                </div>
                <button onClick={() => scrollTo("contact")} className="w-fit flex items-center gap-2 font-bold px-8 py-3.5 rounded-full text-[#0C0005] hover:scale-105 transition-transform shadow-[0_0_30px_#FFD70060]" style={{ background: "linear-gradient(135deg, #FFD700, #FFA500)" }}>
                  Order Aari Work 🪡
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════
          HOW IT WORKS
      ═══════════════════════════════ */}
      <section className="py-24 px-4 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #150008 0%, #0C0005 100%)" }}>

        <div className="absolute inset-0 pointer-events-none opacity-30" style={{ backgroundImage: "radial-gradient(circle at 50% 50%, #C41E3A20 0%, transparent 60%)" }} />

        <div className="max-w-6xl mx-auto">
          <div id="hiw-head" data-animate className={`text-center mb-16 transition-all duration-1000 ${isVisible("hiw-head") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-[#FFD700]/40" />
              <span className="text-[#FFD700] text-xs tracking-[6px] uppercase">Simple Process</span>
              <div className="h-px w-12 bg-[#FFD700]/40" />
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-white" style={{ fontFamily: "'Rozha One', serif" }}>
              How It{" "}
              <span style={{ background: "linear-gradient(135deg, #FFD700, #C41E3A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Works</span>
            </h2>
          </div>

          {/* Note card */}
          <div id="hiw-note" data-animate className={`max-w-3xl mx-auto mb-14 transition-all duration-1000 ${isVisible("hiw-note") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div className="relative rounded-2xl p-6 overflow-hidden" style={{ background: "linear-gradient(135deg, #1A0008, #2D0010)", border: "1px solid #FFD70020" }}>
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: "linear-gradient(90deg, #C41E3A, #FFD700, #C41E3A)" }} />
              <div className="flex items-start gap-4">
                <div className="text-3xl animate-bounce">💡</div>
                <div>
                  <p className="font-bold text-[#FFD700] mb-1.5 text-base">Important — How We Work</p>
                  <p className="text-[#FFE0A0]/70 text-sm leading-relaxed">
                    We <span className="text-[#C41E3A] font-bold">do not sketch or create original designs</span>.
                    You either <span className="text-[#FFD700] font-semibold">send us your reference design</span> (photo, Instagram pic, sketch) OR{" "}
                    <span className="text-[#FFD700] font-semibold">choose from our collection</span> — and we craft it with precision!
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Steps */}
          <div className="relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-[52px] left-[10%] right-[10%] h-px" style={{ background: "linear-gradient(90deg, transparent, #FFD70030, #FFD700, #FFD70030, transparent)" }} />

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {steps.map((s, i) => (
                <div key={i} id={`step-${i}`} data-animate className={`flex flex-col items-center text-center group transition-all duration-700 ${isVisible(`step-${i}`) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`} style={{ transitionDelay: `${i * 100}ms` }}>
                  <div className="relative mb-5">
                    <div className="w-[100px] h-[100px] rounded-full flex items-center justify-center text-3xl relative z-10 group-hover:scale-110 transition-transform duration-300" style={{ background: "linear-gradient(135deg, #1A0008, #2D0010)", border: "2px solid #FFD70040", boxShadow: "0 0 20px #FFD70020, inset 0 0 20px #FFD70010" }}>
                      {s.icon}
                      <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "radial-gradient(circle, #FFD70020, transparent)", boxShadow: "0 0 30px #FFD70060" }} />
                    </div>
                    <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-black text-[#0C0005]" style={{ background: "linear-gradient(135deg, #FFD700, #FFA500)" }}>
                      {s.n}
                    </div>
                  </div>
                  <h4 className="font-bold text-white text-base mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{s.title}</h4>
                  <p className="text-[#FFE0A0]/50 text-xs leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════
          GALLERY SECTION
      ═══════════════════════════════ */}
      <section id="gallery" className="py-28 px-4" style={{ background: "linear-gradient(180deg, #0C0005 0%, #08000A 100%)" }}>
        <div className="max-w-7xl mx-auto">

          <div id="gal-head" data-animate className={`text-center mb-14 transition-all duration-1000 ${isVisible("gal-head") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-[#FFD700]/40" />
              <span className="text-[#FFD700] text-xs tracking-[6px] uppercase">Our Portfolio</span>
              <div className="h-px w-12 bg-[#FFD700]/40" />
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-white mb-4" style={{ fontFamily: "'Rozha One', serif" }}>
              Handcrafted{" "}
              <span style={{ background: "linear-gradient(135deg, #FFD700, #FFA500)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Masterpieces</span>
            </h2>
            <p className="text-[#FFE0A0]/50 text-sm max-w-sm mx-auto">A glimpse into our world of artisanal fashion</p>
          </div>

          {/* Filter tabs */}
          <div className="flex items-center justify-center gap-3 mb-10 flex-wrap">
            {["All", "Aari", "Blouse", "Fall"].map((t) => (
              <button key={t} onClick={() => setTab(t)} className={`relative px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 overflow-hidden ${tab === t ? "text-[#0C0005] shadow-[0_0_20px_#FFD70060] scale-105" : "text-[#FFD700]/60 border border-[#FFD700]/20 hover:border-[#FFD700]/50 hover:text-[#FFD700]"}`}
                style={tab === t ? { background: "linear-gradient(135deg, #FFD700, #FFA500)" } : {}}>
                {t}
              </button>
            ))}
          </div>

          {/* Gallery Grid — Masonry-style */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {filtered.map((item, i) => (
              <div key={`${tab}-${i}`} className={`group relative rounded-2xl overflow-hidden cursor-pointer ${i === 0 || i === 5 ? "md:col-span-2 md:row-span-2" : ""} aspect-square`}
                style={{ animation: `fadeInUp 0.5s ease ${i * 0.05}s both` }}>
                <img src={item.img} alt={item.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                {/* Overlay */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-400" style={{ background: "linear-gradient(to top, #0C0005EE 0%, #0C000560 50%, transparent 100%)" }} />
                {/* Tag chip */}
                <div className="absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-2 group-hover:translate-y-0" style={{ background: "linear-gradient(135deg, #FFD700, #FFA500)", color: "#0C0005" }}>
                  {item.tag}
                </div>
                {/* Label */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-400">
                  <p className="text-white font-semibold text-sm">{item.label}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {[...Array(5)].map((_, j) => <span key={j} className="text-[#FFD700] text-xs">★</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href="https://wa.me/919892951411?text=Hi!%20I%20want%20to%20see%20more%20designs%20from%20Rohini%20Fashion" className="inline-flex items-center gap-3 border border-[#FFD700]/30 text-[#FFD700] px-8 py-3.5 rounded-full text-sm font-medium hover:bg-[#FFD700]/10 hover:border-[#FFD700]/60 transition-all duration-300">
              📱 WhatsApp for More Designs
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════
          ABOUT SECTION
      ═══════════════════════════════ */}
      <section id="about" className="py-28 px-4 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #08000A 0%, #0C0005 100%)" }}>

        <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none" style={{ background: "radial-gradient(ellipse at 100% 50%, #FFD700, transparent 70%)" }} />

        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">

            {/* Image column */}
            <div id="about-img" data-animate className={`relative transition-all duration-1000 ${isVisible("about-img") ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-16"}`}>
              {/* Main image */}
              <div className="relative rounded-[2rem] overflow-hidden" style={{ boxShadow: "0 0 80px #C41E3A30, 0 0 160px #C41E3A10" }}>
                <img src="/images/housewife-artisan.jpg" alt="Rohini tai — Home Artisan" className="w-full h-[520px] object-cover" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #0C0005 0%, transparent 50%)" }} />

                {/* Overlay text on image */}
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="text-white/90 font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>Rohini Tai</div>
                  <div className="text-[#FFD700]/70 text-sm">Founder & Master Artisan</div>
                  <div className="text-white/40 text-xs mt-1">Maharashtrian Housewife · Aari Work Expert</div>
                </div>
              </div>

              {/* Floating stat cards */}
              <div className="absolute -top-6 -right-6 animate-float">
                <div className="rounded-2xl p-5 text-center shadow-2xl" style={{ background: "linear-gradient(135deg, #FFD700, #FFA500)", minWidth: "110px" }}>
                  <div className="text-[#0C0005] font-black text-3xl" style={{ fontFamily: "'Rozha One', serif" }}>10+</div>
                  <div className="text-[#0C0005]/70 text-[10px] font-bold tracking-widest uppercase">Years of<br />Mastery</div>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-6 animate-float" style={{ animationDelay: "1.5s" }}>
                <div className="rounded-2xl p-4 shadow-2xl backdrop-blur-md" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,215,0,0.2)" }}>
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">🏠</div>
                    <div>
                      <div className="text-[#FFD700] font-bold text-sm">Home Studio</div>
                      <div className="text-[#FFE0A0]/50 text-xs">Maharashtra</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative ring */}
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[580px] h-[580px] rounded-full" style={{ border: "1px solid #FFD70010" }} />
            </div>

            {/* Text column */}
            <div id="about-txt" data-animate className={`transition-all duration-1000 ${isVisible("about-txt") ? "opacity-100 translate-x-0" : "opacity-0 translate-x-16"}`}>

              <div className="inline-flex items-center gap-3 mb-6">
                <div className="h-px w-10 bg-[#FFD700]/40" />
                <span className="text-[#FFD700] text-xs tracking-[6px] uppercase">Our Story</span>
              </div>

              <h2 className="text-5xl md:text-6xl font-black text-white mb-2 leading-tight" style={{ fontFamily: "'Rozha One', serif" }}>
                A Labour
              </h2>
              <h2 className="text-5xl md:text-6xl font-black mb-6 leading-tight" style={{ fontFamily: "'Rozha One', serif", background: "linear-gradient(135deg, #FFD700, #FFA500, #C41E3A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                of Love
              </h2>

              <p className="text-[#FFE0A0]/80 text-base leading-relaxed mb-4" style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic" }}>
                From a Maharashtrian home to your heart…
              </p>

              <div className="space-y-4 text-[#FFE0A0]/60 text-sm leading-relaxed mb-10">
                <p>
                  Rohini Fashion is a <strong className="text-[#FFD700]">home-based fashion craft studio</strong> run by a passionate
                  Maharashtrian housewife with over <strong className="text-[#FFD700]">10 years of dedicated expertise</strong> in traditional needlework arts.
                </p>
                <p>
                  What started as a love for embroidery has blossomed into a craft business — bringing smiles to
                  hundreds of families across Maharashtra. Every piece carries the warmth and care only a housewife artisan can offer.
                </p>
                <p>
                  We specialize in <strong className="text-[#FFA500]">Aari work</strong>, blouse stitching, and saree fall &amp; biding —
                  all crafted from home, with the precision of a professional studio.
                </p>
              </div>

              {/* Value tiles */}
              <div className="grid grid-cols-2 gap-3 mb-10">
                {[
                  { icon: "🏠", title: "Home-Based Studio", sub: "Crafted with homely warmth" },
                  { icon: "❤️", title: "Made with Love", sub: "Passion in every stitch" },
                  { icon: "🎨", title: "Bring Your Design", sub: "Or choose from ours" },
                  { icon: "⚡", title: "10+ Yrs Expertise", sub: "Decade of mastery" },
                ].map((v) => (
                  <div key={v.title} className="group rounded-2xl p-4 hover:-translate-y-1 transition-all duration-300" style={{ background: "linear-gradient(135deg, #1A0008, #0C0005)", border: "1px solid #FFD70010" }}>
                    <div className="text-2xl mb-2">{v.icon}</div>
                    <div className="text-white font-semibold text-sm">{v.title}</div>
                    <div className="text-[#FFE0A0]/40 text-xs mt-0.5">{v.sub}</div>
                  </div>
                ))}
              </div>

              <button onClick={() => scrollTo("contact")} className="flex items-center gap-3 font-bold px-8 py-4 rounded-full text-white hover:scale-105 transition-transform shadow-[0_0_30px_#C41E3A50]" style={{ background: "linear-gradient(135deg, #C41E3A, #8B0000)" }}>
                Connect with Us 🌸
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════
          TESTIMONIALS
      ═══════════════════════════════ */}
      <section className="py-24 px-4 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #0C0005 0%, #150008 100%)" }}>

        <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ background: "radial-gradient(ellipse at 50% 100%, #FFD70020, transparent 60%)" }} />

        <div className="max-w-7xl mx-auto">
          <div id="test-head" data-animate className={`text-center mb-14 transition-all duration-1000 ${isVisible("test-head") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-[#FFD700]/40" />
              <span className="text-[#FFD700] text-xs tracking-[6px] uppercase">Customer Love</span>
              <div className="h-px w-12 bg-[#FFD700]/40" />
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-white" style={{ fontFamily: "'Rozha One', serif" }}>
              What They{" "}
              <span style={{ background: "linear-gradient(135deg, #FFD700, #FFA500)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Say</span>
            </h2>
          </div>

          {/* Featured testimonial */}
          <div className="max-w-3xl mx-auto mb-8">
            <div className="relative rounded-3xl p-10 text-center overflow-hidden" style={{ background: "linear-gradient(135deg, #1A0008, #2D0015)", border: "1px solid #FFD70020" }}>
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl" style={{ background: "linear-gradient(90deg, #C41E3A, #FFD700, #FFA500, #C41E3A)" }} />
              <div className="absolute inset-0 opacity-5" style={{ background: "radial-gradient(circle at 50% 0%, #FFD700, transparent 60%)" }} />

              <div className="text-6xl text-[#FFD700]/10 font-black leading-none mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>"</div>

              <div className="flex justify-center gap-1 mb-5">
                {[...Array(5)].map((_, i) => <span key={i} className="text-[#FFD700] text-lg">★</span>)}
              </div>

              <p className="text-[#FFE8C0]/80 text-base md:text-lg leading-relaxed mb-8 italic" style={{ fontFamily: "'Playfair Display', serif" }}>
                "{testimonials[activeTestimonial].review}"
              </p>

              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-black text-lg shadow-lg" style={{ background: "linear-gradient(135deg, #C41E3A, #8B0000)" }}>
                  {testimonials[activeTestimonial].name[0]}
                </div>
                <div className="text-left">
                  <div className="font-bold text-white">{testimonials[activeTestimonial].name}</div>
                  <div className="text-[#FFD700]/60 text-xs">📍 {testimonials[activeTestimonial].city} · {testimonials[activeTestimonial].tag}</div>
                </div>
              </div>

              {/* Dots */}
              <div className="flex justify-center gap-2 mt-8">
                {testimonials.map((_, i) => (
                  <button key={i} onClick={() => setActiveTestimonial(i)} className={`rounded-full transition-all duration-300 ${i === activeTestimonial ? "w-8 h-2.5 bg-[#FFD700]" : "w-2.5 h-2.5 bg-[#FFD700]/20 hover:bg-[#FFD700]/40"}`} />
                ))}
              </div>
            </div>
          </div>

          {/* All testimonials grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {testimonials.map((t, i) => (
              <button key={i} onClick={() => setActiveTestimonial(i)} className={`text-left rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 ${i === activeTestimonial ? "border-[#FFD700]/40 shadow-[0_0_20px_#FFD70020]" : "border-white/5 opacity-60 hover:opacity-100"}`} style={{ background: "linear-gradient(135deg, #1A0008, #0C0005)", border: "1px solid" }}>
                <div className="flex gap-0.5 mb-3">{[...Array(5)].map((_, j) => <span key={j} className="text-[#FFD700] text-xs">★</span>)}</div>
                <p className="text-[#FFE0A0]/70 text-xs leading-relaxed mb-4 line-clamp-3 italic">"{t.review}"</p>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs" style={{ background: "linear-gradient(135deg, #C41E3A, #8B0000)" }}>{t.name[0]}</div>
                  <div>
                    <div className="text-white text-xs font-semibold">{t.name}</div>
                    <div className="text-[#FFD700]/40 text-[10px]">{t.city}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════
          FAQ SECTION
      ═══════════════════════════════ */}
      <section className="py-24 px-4 relative" style={{ background: "linear-gradient(180deg, #150008 0%, #0C0005 100%)" }}>
        <div className="max-w-4xl mx-auto">
          <div id="faq-head" data-animate className={`text-center mb-14 transition-all duration-1000 ${isVisible("faq-head") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-[#FFD700]/40" />
              <span className="text-[#FFD700] text-xs tracking-[6px] uppercase">Questions</span>
              <div className="h-px w-12 bg-[#FFD700]/40" />
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-white" style={{ fontFamily: "'Rozha One', serif" }}>
              Frequently Asked{" "}
              <span style={{ background: "linear-gradient(135deg, #FFD700, #C41E3A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Questions</span>
            </h2>
          </div>

          <div className="space-y-3" id="faq-list" data-animate>
            {faqs.map((faq, i) => (
              <div key={i} className={`rounded-2xl overflow-hidden transition-all duration-300 ${openFaq === i ? "shadow-[0_0_30px_#FFD70015]" : ""}`} style={{ background: "linear-gradient(135deg, #1A0008, #0C0005)", border: `1px solid ${openFaq === i ? "#FFD70030" : "#FFD70010"}` }}>
                <button className="w-full flex items-center justify-between gap-4 px-7 py-5 text-left" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span className="font-semibold text-white text-sm leading-snug">{faq.q}</span>
                  <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${openFaq === i ? "rotate-45 bg-[#FFD700] text-[#0C0005]" : "bg-[#FFD700]/10 text-[#FFD700]"}`}>+</span>
                </button>
                <div className={`overflow-hidden transition-all duration-500 ${openFaq === i ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}`}>
                  <div className="px-7 pb-6">
                    <div className="h-px bg-[#FFD700]/10 mb-4" />
                    <p className="text-[#FFE0A0]/60 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════
          CONTACT SECTION
      ═══════════════════════════════ */}
      <section id="contact" className="py-28 px-4 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #0C0005 0%, #1A0008 100%)" }}>

        {/* Giant mandala bg */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] opacity-5 pointer-events-none">
          <img src="/images/mandala-gold.png" alt="" className="w-full h-full" />
        </div>
        <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-[400px] h-[400px] opacity-5 pointer-events-none">
          <img src="/images/mandala-gold.png" alt="" className="w-full h-full" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">

          <div id="con-head" data-animate className={`text-center mb-16 transition-all duration-1000 ${isVisible("con-head") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-[#FFD700]/40" />
              <span className="text-[#FFD700] text-xs tracking-[6px] uppercase">Get In Touch</span>
              <div className="h-px w-12 bg-[#FFD700]/40" />
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-white mb-4" style={{ fontFamily: "'Rozha One', serif" }}>
              Let's Create{" "}
              <span style={{ background: "linear-gradient(135deg, #FFD700, #FFA500, #C41E3A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Together</span>
            </h2>
            <p className="text-[#FFE0A0]/50 text-sm max-w-md mx-auto">Ready to bring your dream piece to life? We'd love to hear from you!</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">

            {/* Left: Contact cards */}
            <div className="space-y-4" id="con-cards" data-animate>
              <h3 className="text-2xl font-bold text-white mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>Reach Out Directly</h3>

              {/* WhatsApp */}
              <a href="https://wa.me/919892951411?text=Hello%20Rohini%20Fashion!%20I%20would%20like%20to%20enquire%20about%20your%20services." className="group flex items-center gap-4 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_#25D36640]" style={{ background: "linear-gradient(135deg, #1A0008, #0C0005)", border: "1px solid #25D36620" }}>
                <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 group-hover:scale-110 transition-transform" style={{ background: "linear-gradient(135deg, #25D366, #128C7E)" }}>💬</div>
                <div className="flex-1">
                  <div className="text-white font-semibold">WhatsApp Us</div>
                  <div className="text-[#FFE0A0]/50 text-sm">+91 9892951411</div>
                </div>
                <div className="text-[#25D366] text-xs px-2 py-1 rounded-full border border-[#25D366]/30">Fastest ⚡</div>
              </a>

              {/* Phone */}
              <div className="flex items-center gap-4 rounded-2xl p-5" style={{ background: "linear-gradient(135deg, #1A0008, #0C0005)", border: "1px solid #FFD70010" }}>
                <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: "linear-gradient(135deg, #C41E3A20, #8B000020)", border: "1px solid #C41E3A30" }}>📞</div>
                <div>
                  <div className="text-white font-semibold">Call Us</div>
                  <div className="text-[#FFE0A0]/50 text-sm">+91 9892951411</div>
                  <div className="text-[#FFE0A0]/30 text-xs">Mon–Sat · 9 AM – 7 PM</div>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-4 rounded-2xl p-5" style={{ background: "linear-gradient(135deg, #1A0008, #0C0005)", border: "1px solid #FFD70010" }}>
                <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: "linear-gradient(135deg, #6B21A820, #4A0E4E20)", border: "1px solid #6B21A830" }}>📍</div>
                <div>
                  <div className="text-white font-semibold">Location</div>
                  <div className="text-[#FFE0A0]/50 text-sm">Maharashtra, India</div>
                  <div className="text-[#FFD700]/50 text-xs">🚚 Home delivery available</div>
                </div>
              </div>

              {/* Instagram */}
              <div className="flex items-center gap-4 rounded-2xl p-5" style={{ background: "linear-gradient(135deg, #1A0008, #0C0005)", border: "1px solid #FFD70010" }}>
                <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: "linear-gradient(135deg, #833AB480, #FD1D1D80, #F7773780)", border: "1px solid #833AB430" }}>📸</div>
                <div>
                  <div className="text-white font-semibold">Instagram</div>
                  <div className="text-[#FFE0A0]/50 text-sm">@rohini_fashion</div>
                  <div className="text-[#FFA500]/50 text-xs">See our latest work daily!</div>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div id="con-form" data-animate className="rounded-3xl p-8 relative overflow-hidden min-h-[500px] flex flex-col" style={{ background: "linear-gradient(135deg, #1A0008, #0C0005)", border: "1px solid #FFD70020" }}>
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl" style={{ background: "linear-gradient(90deg, #C41E3A, #FFD700, #FFA500, #C41E3A)" }} />
              <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full opacity-10 blur-3xl" style={{ background: "#FFD700" }} />

              {isSuccess ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center animate-fadeInUp">
                  <div className="w-20 h-20 rounded-full bg-[#FFD700]/10 border border-[#FFD700]/30 flex items-center justify-center text-4xl mb-6 shadow-[0_0_40px_#FFD70020]">
                    🌸
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Inquiry Received!</h3>
                  <p className="text-[#FFE0A0]/60 text-sm leading-relaxed mb-8">
                    Thank you for reaching out. Rohini Tai will get back to you on WhatsApp or call shortly.
                  </p>
                  <button onClick={() => setIsSuccess(false)} className="text-[#FFD700] text-xs font-bold tracking-widest uppercase hover:underline">
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="text-2xl font-bold text-white mb-7" style={{ fontFamily: "'Playfair Display', serif" }}>Send an Inquiry</h3>

                  <form className="space-y-4" onSubmit={handleSubmit}>
                    {[
                      { label: "Your Name", type: "text", placeholder: "e.g., Sunita Patil", required: true, name: "name" },
                      { label: "Phone / WhatsApp", type: "tel", placeholder: "+91 XXXXX XXXXX", required: true, name: "phone" },
                    ].map((f) => (
                      <div key={f.label}>
                        <label className="block text-[#FFE0A0]/60 text-xs mb-2 tracking-widest uppercase">{f.label}</label>
                        <input type={f.type} placeholder={f.placeholder} required={f.required} name={f.name}
                          className="w-full rounded-xl px-4 py-3.5 text-sm text-white placeholder-white/20 focus:outline-none transition-all duration-300"
                          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,215,0,0.15)" }}
                          onFocus={(e) => (e.target as HTMLInputElement).style.borderColor = "rgba(255,215,0,0.5)"}
                          onBlur={(e) => (e.target as HTMLInputElement).style.borderColor = "rgba(255,215,0,0.15)"} />
                      </div>
                    ))}

                    <div>
                      <label className="block text-[#FFE0A0]/60 text-xs mb-2 tracking-widest uppercase">Service Required</label>
                      <select required name="service" className="w-full rounded-xl px-4 py-3.5 text-sm focus:outline-none transition-all duration-300" style={{ background: "#1A0008", border: "1px solid rgba(255,215,0,0.15)", color: "rgba(255,224,160,0.7)" }}>
                        <option value="">Select service...</option>
                        <option>Aari Work</option>
                        <option>Blouse Stitching</option>
                        <option>Fall & Biding</option>
                        <option>Multiple Services</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[#FFE0A0]/60 text-xs mb-2 tracking-widest uppercase">Your Message</label>
                      <textarea rows={3} placeholder="Describe your design requirements..." name="message"
                        className="w-full rounded-xl px-4 py-3.5 text-sm text-white placeholder-white/20 focus:outline-none resize-none transition-all duration-300"
                        style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,215,0,0.15)" }}
                        onFocus={(e) => (e.target as HTMLTextAreaElement).style.borderColor = "rgba(255,215,0,0.5)"}
                        onBlur={(e) => (e.target as HTMLTextAreaElement).style.borderColor = "rgba(255,215,0,0.15)"} />
                    </div>

                    <button type="submit" disabled={isSubmitting} className={`w-full py-4 rounded-xl font-bold text-[#0C0005] hover:scale-[1.02] transition-all shadow-[0_0_30px_#FFD70040] relative overflow-hidden group ${isSubmitting ? "opacity-70 cursor-wait" : ""}`} style={{ background: "linear-gradient(135deg, #FFD700, #FFA500)" }}>
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        {isSubmitting ? (
                          <>
                            <div className="w-4 h-4 border-2 border-[#0C0005]/30 border-t-[#0C0005] rounded-full animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>Send Inquiry 🌸</>
                        )}
                      </span>
                      <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>

          {/* Big WhatsApp CTA */}
          <div className="mt-12 rounded-3xl p-10 text-center relative overflow-hidden" style={{ background: "linear-gradient(135deg, #1A0008, #2D0015, #1A0008)", border: "1px solid #FFD70015" }}>
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 30% 50%, #FFD700 0%, transparent 40%), radial-gradient(circle at 70% 50%, #C41E3A 0%, transparent 40%)" }} />
            <div className="relative z-10">
              <div className="text-5xl mb-4 animate-float">🪡</div>
              <h3 className="text-3xl font-black text-[#FFD700] mb-3" style={{ fontFamily: "'Rozha One', serif" }}>Your Design, Our Craft</h3>
              <p className="text-[#FFE0A0]/60 text-sm max-w-sm mx-auto mb-7 leading-relaxed">
                Send us your reference image on WhatsApp and get a quote within hours. Your dream piece is just a message away!
              </p>
              <a href="https://wa.me/919892951411?text=Hello%20Rohini%20Fashion!%20I%20would%20like%20to%20enquire%20about%20your%20services." className="inline-flex items-center gap-3 font-bold text-base px-10 py-4 rounded-full text-white hover:scale-105 transition-transform shadow-[0_0_40px_#25D36660]" style={{ background: "linear-gradient(135deg, #25D366, #128C7E)" }}>
                <span className="text-2xl">💬</span> Chat on WhatsApp Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════
          FOOTER
      ═══════════════════════════════ */}
      <footer className="py-14 px-4 border-t border-[#FFD700]/10" style={{ background: "#050002" }}>
        <div className="max-w-7xl mx-auto">

          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10 pb-10 border-b border-[#FFD700]/10">

            {/* Brand */}
            <div className="flex items-center gap-4">
              <div className="relative w-14 h-14 flex-shrink-0">
                <div className="absolute inset-0 rounded-full opacity-70 animate-spin-slow" style={{ background: "linear-gradient(135deg, #FFD700, #FFA500, #C41E3A)", animationDuration: "8s" }} />
                <div className="absolute inset-[2px] rounded-full bg-[#050002] flex items-center justify-center overflow-hidden border border-[#FFD700]/20">
                  <img src="/images/mainlogo.svg" alt="Rohini Fashion Logo" className="w-full h-full object-cover rounded-full" />
                </div>
              </div>
              <div>
                <div className="text-[#FFD700] text-2xl font-black" style={{ fontFamily: "'Rozha One', serif" }}>Rohini Fashion</div>
                <div className="text-[#FFD700]/30 text-xs tracking-[4px] uppercase">Maharashtrian Artisan · Est. 2014</div>
              </div>
            </div>

            {/* Nav */}
            <div className="flex flex-wrap justify-center gap-6">
              {[["home", "Home"], ["services", "Services"], ["gallery", "Gallery"], ["about", "About"], ["contact", "Contact"]].map(([id, label]) => (
                <button key={id} onClick={() => scrollTo(id)} className="text-[#FFE0A0]/30 hover:text-[#FFD700] text-sm transition-colors duration-300 capitalize">{label}</button>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {["Aari Work", "Blouse Stitching", "Fall & Biding", "Maharashtra", "Handcrafted", "10+ Years", "Maharashtrian", "Pune", "Home Studio", "Bridal Work"].map((tag) => (
              <span key={tag} className="text-[10px] text-[#FFD700]/30 border border-[#FFD700]/10 px-3 py-1 rounded-full hover:border-[#FFD700]/30 hover:text-[#FFD700]/50 transition-all duration-300 cursor-default">{tag}</span>
            ))}
          </div>

          <div className="text-center space-y-1">
            <p className="text-[#FFD700]/20 text-xs">© {new Date().getFullYear()} Rohini Fashion. All rights reserved. · Maharashtra, India</p>
            <p className="text-[#FFD700]/15 text-xs">Made with ❤️ for the love of Indian craftsmanship</p>
          </div>
        </div>
      </footer>

      {/* ═══════════════════════════════
          FLOATING WHATSAPP
      ═══════════════════════════════ */}
      <a href="https://wa.me/919892951411?text=Hello%20Rohini%20Fashion!%20I%20would%20like%20to%20enquire%20about%20your%20services." target="_blank" rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 group flex items-center gap-0 hover:gap-3 overflow-hidden rounded-full transition-all duration-500 font-bold text-white shadow-[0_0_30px_#25D36680] hover:shadow-[0_0_50px_#25D36699]"
        style={{ background: "linear-gradient(135deg, #25D366, #128C7E)", height: "60px", padding: "0 18px" }}>
        <span className="text-2xl flex-shrink-0">💬</span>
        <span className="text-sm max-w-0 group-hover:max-w-[120px] overflow-hidden transition-all duration-500 whitespace-nowrap">WhatsApp Us</span>
      </a>

      {/* ═══════════════════════════════
          GLOBAL STYLES
      ═══════════════════════════════ */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Rozha+One&family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Poppins:wght@300;400;500;600;700;900&display=swap');

        @keyframes particleFloat {
          0%, 100% { transform: translateY(0) translateX(0) scale(1); opacity: 0; }
          10% { opacity: 1; }
          50% { transform: translateY(-40px) translateX(20px) scale(1.2); }
          90% { opacity: 0.8; }
        }

        @keyframes floatAnim {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        .animate-float { animation: floatAnim 3s ease-in-out infinite; }

        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow { animation: spinSlow 20s linear infinite; }

        @keyframes heroFadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hero-fade-in {
          opacity: 0;
          animation: heroFadeIn 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes tickerScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .ticker-scroll { animation: tickerScroll 30s linear infinite; }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        html { scroll-behavior: smooth; }

        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0C0005; }
        ::-webkit-scrollbar-thumb { background: linear-gradient(#C41E3A, #FFD700); border-radius: 99px; }

        * { box-sizing: border-box; }
        .line-clamp-3 { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
      `}</style>
    </div>
  );
}
