import { type FormEvent, useState } from "react";

// ─── Data ──────────────────────────────────────────────────────────────────

const riceVarieties = [
  {
    id: "basmati",
    hindi: "बासमती चावल",
    english: "Basmati Rice",
    price: 85,
    badge: "प्रीमियम",
    desc: "लंबे दाने वाला सुगंधित बासमती, बिरयानी के लिए सर्वोत्तम।",
    img: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&auto=format&fit=crop",
  },
  {
    id: "sela",
    hindi: "सेला चावल",
    english: "Sela Rice",
    price: 55,
    badge: "पौष्टिक",
    desc: "उबला हुआ सेला चावल, पौष्टिक और स्वादिष्ट।",
    img: "https://images.unsplash.com/photo-1536304993881-ff86e0c9c24b?w=500&auto=format&fit=crop",
  },
  {
    id: "parmal",
    hindi: "परमल चावल",
    english: "Parmal Rice",
    price: 45,
    badge: "किफ़ायती",
    desc: "रोज़मर्रा के खाने के लिए किफ़ायती और स्वादिष्ट।",
    img: "https://images.unsplash.com/photo-1559154230-2dbdaa8e3b8a?w=500&auto=format&fit=crop",
  },
  {
    id: "mini-dubar",
    hindi: "मिनी दुबार चावल",
    english: "Mini Dubar Rice",
    price: 60,
    badge: "लोकप्रिय",
    desc: "छोटे और मोटे दाने, पुलाव और दाल-चावल के लिए बेहतरीन।",
    img: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=500&auto=format&fit=crop",
  },
  {
    id: "masoori",
    hindi: "मसूरी चावल",
    english: "Masoori Rice",
    price: 50,
    badge: "स्वादिष्ट",
    desc: "मुलायम और स्वादिष्ट, दक्षिण भारतीय व्यंजनों में लोकप्रिय।",
    img: "https://images.unsplash.com/photo-1627483297886-49710ae1fc22?w=500&auto=format&fit=crop",
  },
  {
    id: "brown",
    hindi: "ब्राउन राइस",
    english: "Brown Rice",
    price: 75,
    badge: "स्वास्थ्यवर्धक",
    desc: "फाइबर से भरपूर, स्वास्थ्य के लिए सर्वोत्तम विकल्प।",
    img: "https://images.unsplash.com/photo-1642507814875-bd45b5a1b3e2?w=500&auto=format&fit=crop",
  },
];

const farmImages = [
  {
    id: "farm-1",
    src: "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?w=700&auto=format&fit=crop",
    alt: "धान के खेत",
  },
  {
    id: "farm-2",
    src: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=700&auto=format&fit=crop",
    alt: "हरे भरे खेत",
  },
  {
    id: "farm-3",
    src: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=700&auto=format&fit=crop",
    alt: "फसल कटाई",
  },
  {
    id: "farm-4",
    src: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=700&auto=format&fit=crop",
    alt: "खेत का नज़ारा",
  },
  {
    id: "farm-5",
    src: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=700&auto=format&fit=crop",
    alt: "किसान काम करते हुए",
  },
  {
    id: "farm-6",
    src: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=700&auto=format&fit=crop",
    alt: "प्राकृतिक खेती",
  },
];

const processSteps = [
  { icon: "🌱", title: "बीज बुआई", desc: "चुने हुए उन्नत बीजों की बुआई" },
  { icon: "🌾", title: "फसल उगाना", desc: "प्राकृतिक खाद से पोषण" },
  { icon: "✂️", title: "कटाई", desc: "समय पर मशीनी कटाई" },
  { icon: "🏭", title: "प्रसंस्करण", desc: "आधुनिक मिल में पॉलिशिंग" },
  { icon: "📦", title: "पैकेजिंग", desc: "स्वच्छ एवं सुरक्षित पैकेट" },
  { icon: "🚚", title: "डिलीवरी", desc: "सीधे आपके दरवाज़े तक" },
];

// ─── Section Heading ────────────────────────────────────────────────────────

function SectionHeading({
  label,
  title,
  subtitle,
  light = false,
}: {
  label: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}) {
  return (
    <div className="text-center mb-16">
      <p
        className={`text-xs font-bold tracking-[0.3em] uppercase mb-3 ${light ? "text-accent" : "text-primary"}`}
      >
        {label}
      </p>
      <h2
        className={`font-display text-4xl md:text-5xl font-bold mb-4 leading-tight ${light ? "text-white" : "text-foreground"}`}
      >
        {title}
      </h2>
      <div
        className="w-16 h-1 mx-auto rounded-full mb-5"
        style={{
          background:
            "linear-gradient(90deg, oklch(0.48 0.18 145), oklch(0.62 0.15 70))",
        }}
      />
      {subtitle && (
        <p
          className={`text-lg max-w-xl mx-auto leading-relaxed ${light ? "text-white/70" : "text-muted-foreground"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

// ─── Hero ───────────────────────────────────────────────────────────────────

function HeroSection() {
  const scrollToOrder = () => {
    document.getElementById("order")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToPrices = () => {
    document
      .getElementById("price-list")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video / Image background */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="https://cdn.coverr.co/videos/coverr-rice-field-1585/1080p.mp4"
        autoPlay
        muted
        loop
        playsInline
        poster="/assets/generated/hero-rice-fields.dim_1920x1080.jpg"
      />

      {/* Dual-layer gradient overlay */}
      <div className="absolute inset-0 hero-gradient-dual" />

      {/* Decorative grain motif */}
      <div className="absolute top-16 right-12 opacity-20 animate-float hidden lg:block select-none pointer-events-none">
        <svg
          width="120"
          height="120"
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
        >
          <ellipse
            cx="60"
            cy="60"
            rx="18"
            ry="40"
            fill="oklch(0.82 0.18 70)"
            transform="rotate(-20 60 60)"
          />
          <ellipse
            cx="40"
            cy="45"
            rx="12"
            ry="30"
            fill="oklch(0.72 0.15 145)"
            transform="rotate(-40 40 45)"
            opacity="0.7"
          />
          <ellipse
            cx="80"
            cy="75"
            rx="10"
            ry="25"
            fill="oklch(0.82 0.18 70)"
            transform="rotate(10 80 75)"
            opacity="0.6"
          />
          <ellipse
            cx="55"
            cy="30"
            rx="8"
            ry="20"
            fill="oklch(0.9 0.1 145)"
            transform="rotate(-55 55 30)"
            opacity="0.5"
          />
        </svg>
      </div>
      <div
        className="absolute bottom-24 left-10 opacity-15 animate-float hidden lg:block select-none pointer-events-none"
        style={{ animationDelay: "1.5s" }}
      >
        <svg
          width="80"
          height="80"
          viewBox="0 0 80 80"
          fill="none"
          aria-hidden="true"
        >
          <ellipse
            cx="40"
            cy="40"
            rx="12"
            ry="28"
            fill="oklch(0.82 0.18 70)"
            transform="rotate(15 40 40)"
          />
          <ellipse
            cx="25"
            cy="30"
            rx="8"
            ry="18"
            fill="oklch(0.72 0.15 145)"
            transform="rotate(-25 25 30)"
            opacity="0.7"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <p className="text-xs font-bold tracking-[0.4em] uppercase mb-6 text-white/60">
          सिद्धार्थ नगर, उत्तर प्रदेश
        </p>

        <h1
          className="font-display text-5xl sm:text-7xl md:text-8xl font-bold text-white mb-4 leading-[1.1]"
          style={{
            textShadow: "0 4px 24px rgba(0,0,0,0.4), 0 2px 8px rgba(0,0,0,0.5)",
          }}
        >
          सिद्धार्थ नगर
          <br />
          <span
            className="text-4xl sm:text-5xl md:text-6xl font-semibold"
            style={{
              color: "oklch(0.88 0.18 70)",
              textShadow: "0 2px 16px rgba(0,0,0,0.35)",
            }}
          >
            राइस प्रोडक्शंस
          </span>
        </h1>

        <p
          className="text-2xl sm:text-3xl font-display italic mb-12 tracking-wide"
          style={{
            color: "oklch(0.92 0.14 70)",
            textShadow:
              "0 2px 12px rgba(0,0,0,0.35), 0 0 40px rgba(198,157,36,0.3)",
            letterSpacing: "0.04em",
          }}
        >
          खेत से सीधे आपके घर तक
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            type="button"
            data-ocid="hero-order-cta"
            onClick={scrollToOrder}
            className="hero-cta-btn"
          >
            अभी ऑर्डर करें
          </button>
          <button
            type="button"
            data-ocid="hero-prices-cta"
            onClick={scrollToPrices}
            className="hero-ghost-btn"
          >
            दाम देखें
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 scroll-indicator">
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          role="presentation"
        >
          <title>नीचे जाएं</title>
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </section>
  );
}

// ─── Stats Banner ────────────────────────────────────────────────────────────

function StatsBanner() {
  const stats = [
    { num: "15+", label: "वर्षों का अनुभव" },
    { num: "500+", label: "खुश ग्राहक" },
    { num: "6", label: "चावल की किस्में" },
    { num: "100%", label: "प्राकृतिक खेती" },
  ];
  return (
    <div className="stats-banner">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-display text-4xl font-bold text-white mb-1">
                {s.num}
              </p>
              <p className="text-white/70 text-sm tracking-wide">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Price List ──────────────────────────────────────────────────────────────

function PriceListSection() {
  const scrollToOrder = () => {
    document.getElementById("order")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="price-list" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          label="हमारी किस्में"
          title="हमारे चावल के दाम"
          subtitle="सीधे खेत से — ताज़ा, शुद्ध और किफ़ायती दामों पर।"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {riceVarieties.map((rice, i) => (
            <div
              key={rice.id}
              data-ocid={`rice-card-${rice.id}`}
              className="rice-card shine-overlay"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              {/* Top accent stripe */}
              <div className="rice-card-stripe" />

              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={rice.img}
                  alt={rice.hindi}
                  className="w-full h-full object-cover rice-card-img"
                  loading="lazy"
                />
                {/* Price badge */}
                <div className="absolute top-4 right-4">
                  <span className="price-badge-premium">
                    ₹{rice.price}
                    <span className="text-xs font-normal opacity-80">/kg</span>
                  </span>
                </div>
                {/* Variety badge */}
                <div className="absolute top-4 left-4">
                  <span className="variety-badge">{rice.badge}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-display text-xl font-bold text-foreground mb-1">
                  {rice.hindi}
                </h3>
                <p className="text-muted-foreground text-xs font-semibold tracking-wider uppercase mb-3">
                  {rice.english}
                </p>
                <p className="text-sm text-foreground/75 flex-1 leading-relaxed">
                  {rice.desc}
                </p>

                <button
                  type="button"
                  data-ocid={`order-btn-${rice.id}`}
                  onClick={scrollToOrder}
                  className="btn-premium mt-5 w-full text-center"
                >
                  ऑर्डर करें
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Gallery ─────────────────────────────────────────────────────────────────

function GallerySection() {
  return (
    <section className="py-24 gallery-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          label="प्रकृति की गोद में"
          title="हमारे खेत"
          subtitle="सिद्धार्थ नगर की उपजाऊ धरती पर उगाए जाते हैं हमारे चावल।"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {farmImages.map((img) => (
            <div key={img.id} className="gallery-card">
              <img
                src={img.src}
                alt={img.alt}
                className="gallery-img"
                loading="lazy"
              />
              <div className="gallery-overlay" />
              <p className="gallery-caption">{img.alt}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Process ─────────────────────────────────────────────────────────────────

function ProcessSection() {
  return (
    <section className="py-24 process-section">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          label="हमारी प्रक्रिया"
          title="खेत से थाली तक"
          subtitle="हर कदम पर गुणवत्ता और शुद्धता का वादा।"
          light
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {processSteps.map((step, i) => (
            <div key={step.title} className="process-step">
              <div className="process-num">{i + 1}</div>
              <div className="text-3xl mb-3">{step.icon}</div>
              <h3 className="font-display font-bold text-white text-sm mb-1">
                {step.title}
              </h3>
              <p className="text-white/60 text-xs leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Order ───────────────────────────────────────────────────────────────────

function OrderSection() {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    riceType: "",
    quantity: "",
    address: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise<void>((r) => setTimeout(r, 900));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="order" className="py-24 bg-muted/20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <SectionHeading
          label="सीधे मंगवाएं"
          title="ऑर्डर करें"
          subtitle="फॉर्म भरें, हम जल्द आपसे संपर्क करेंगे।"
        />

        <div className="order-card">
          {submitted ? (
            <div data-ocid="order-success" className="text-center py-14 px-6">
              <div className="success-check">
                <svg
                  className="w-10 h-10 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              {/* Decorative dots */}
              <div className="flex justify-center gap-2 mb-6">
                {["d1", "d2", "d3", "d4", "d5"].map((k, i) => (
                  <span
                    key={k}
                    className="inline-block w-2 h-2 rounded-full"
                    style={{
                      background:
                        i % 2 === 0
                          ? "oklch(0.62 0.15 70)"
                          : "oklch(0.48 0.18 145)",
                      opacity: 0.6 + i * 0.08,
                    }}
                  />
                ))}
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-3">
                ऑर्डर मिल गया! 🎉
              </h3>
              <p className="text-muted-foreground text-base mb-8 leading-relaxed">
                आपका ऑर्डर सफलतापूर्वक दर्ज हो गया है।
                <br />
                हम जल्द ही आपसे संपर्क करेंगे।
              </p>
              <button
                type="button"
                className="btn-premium px-8"
                onClick={() => {
                  setSubmitted(false);
                  setForm({
                    name: "",
                    mobile: "",
                    riceType: "",
                    quantity: "",
                    address: "",
                  });
                }}
              >
                नया ऑर्डर करें
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="p-8 space-y-6"
              data-ocid="order-form"
            >
              <div>
                <label htmlFor="order-name" className="order-label">
                  नाम <span className="text-destructive">*</span>
                </label>
                <input
                  id="order-name"
                  data-ocid="input-name"
                  type="text"
                  required
                  placeholder="आपका पूरा नाम"
                  className="order-input"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div>
                <label htmlFor="order-mobile" className="order-label">
                  मोबाइल नंबर <span className="text-destructive">*</span>
                </label>
                <input
                  id="order-mobile"
                  data-ocid="input-mobile"
                  type="tel"
                  required
                  placeholder="आपका मोबाइल नंबर"
                  className="order-input"
                  value={form.mobile}
                  onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                />
              </div>

              <div>
                <label htmlFor="order-rice-type" className="order-label">
                  चावल का प्रकार <span className="text-destructive">*</span>
                </label>
                <select
                  id="order-rice-type"
                  data-ocid="input-rice-type"
                  required
                  className="order-input"
                  value={form.riceType}
                  onChange={(e) =>
                    setForm({ ...form, riceType: e.target.value })
                  }
                >
                  <option value="">चावल चुनें</option>
                  {riceVarieties.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.hindi} — ₹{r.price}/kg
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="order-quantity" className="order-label">
                  मात्रा (kg) <span className="text-destructive">*</span>
                </label>
                <input
                  id="order-quantity"
                  data-ocid="input-quantity"
                  type="number"
                  required
                  min="1"
                  placeholder="कितने किलो चाहिए?"
                  className="order-input"
                  value={form.quantity}
                  onChange={(e) =>
                    setForm({ ...form, quantity: e.target.value })
                  }
                />
              </div>

              <div>
                <label htmlFor="order-address" className="order-label">
                  पता <span className="text-destructive">*</span>
                </label>
                <textarea
                  id="order-address"
                  data-ocid="input-address"
                  required
                  rows={3}
                  placeholder="डिलीवरी का पूरा पता लिखें"
                  className="order-input resize-none"
                  value={form.address}
                  onChange={(e) =>
                    setForm({ ...form, address: e.target.value })
                  }
                />
              </div>

              <button
                data-ocid="order-submit"
                type="submit"
                disabled={loading}
                className="btn-premium w-full text-lg py-4 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="inline-block w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    भेजा जा रहा है...
                  </span>
                ) : (
                  "ऑर्डर भेजें →"
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

// ─── Payment ─────────────────────────────────────────────────────────────────

function PaymentSection() {
  const upiId = "yourupi@bank";
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=upi://pay?pa=${upiId}&pn=Siddharth+Nagar+Rice&cu=INR`;

  const steps = [
    { n: "1", text: "UPI ऐप खोलें (PhonePe, GPay, Paytm)" },
    { n: "2", text: "QR कोड स्कैन करें या UPI ID दर्ज करें" },
    { n: "3", text: "राशि भरें और भुगतान पूरा करें" },
    { n: "4", text: "स्क्रीनशॉट WhatsApp पर भेजें: +91 98905 23444" },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <SectionHeading
          label="आसान भुगतान"
          title="UPI से भुगतान करें"
          subtitle="सुरक्षित, त्वरित और आसान भुगतान।"
        />

        <div className="payment-card">
          <div className="flex flex-col md:flex-row gap-10 items-center">
            {/* QR */}
            <div className="flex-shrink-0">
              <div className="qr-frame">
                <img
                  src={qrUrl}
                  alt="UPI भुगतान QR कोड"
                  width={220}
                  height={220}
                  className="rounded-xl"
                />
              </div>
              <div className="mt-4 payment-upi-box">
                <p className="text-xs text-muted-foreground mb-1 font-semibold tracking-wider uppercase">
                  UPI ID
                </p>
                <p className="font-mono font-bold text-lg text-foreground select-all">
                  {upiId}
                </p>
              </div>
            </div>

            {/* Steps */}
            <div className="flex-1 space-y-4 text-left">
              {steps.map((s) => (
                <div key={s.n} className="payment-step">
                  <div className="payment-step-num">{s.n}</div>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    {s.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Contact ─────────────────────────────────────────────────────────────────

function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-muted/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <SectionHeading label="हमसे मिलें" title="संपर्क करें" />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* Address */}
          <div className="contact-card" data-ocid="contact-address">
            <div className="contact-icon-wrap">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.8}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.8}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <h3 className="font-display font-bold text-foreground mb-2">पता</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              सिद्धार्थ नगर,
              <br />
              उत्तर प्रदेश, भारत
            </p>
          </div>

          {/* Phone */}
          <div className="contact-card" data-ocid="contact-phone-card">
            <div className="contact-icon-wrap">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.8}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
            </div>
            <h3 className="font-display font-bold text-foreground mb-2">फ़ोन</h3>
            <a
              href="tel:+919890523444"
              data-ocid="contact-phone"
              className="text-primary font-bold text-lg hover:underline"
            >
              +91 98905 23444
            </a>
          </div>

          {/* WhatsApp */}
          <div className="contact-card" data-ocid="contact-whatsapp-card">
            <div className="contact-icon-wrap contact-icon-whatsapp">
              <svg
                className="w-6 h-6 text-white"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </div>
            <h3 className="font-display font-bold text-foreground mb-2">
              WhatsApp
            </h3>
            <a
              href="https://wa.me/919890523444"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="contact-whatsapp"
              className="text-primary font-bold text-lg hover:underline"
            >
              मैसेज करें
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ──────────────────────────────────────────────────────────────────

function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: "सिद्धार्थ नगर राइस प्रोडक्शंस",
        text: "खेत से सीधे आपके घर तक — शुद्ध और ताज़ा चावल।",
        url: window.location.href,
      });
    } else {
      await navigator.clipboard.writeText(window.location.href);
      alert("लिंक कॉपी हो गया!");
    }
  };

  return (
    <footer className="footer-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.48 0.18 145), oklch(0.62 0.15 70))",
                }}
              >
                <span className="text-white font-bold text-lg">स</span>
              </div>
              <div>
                <p className="font-display font-bold text-white leading-tight">
                  सिद्धार्थ नगर
                </p>
                <p className="text-white/50 text-xs">राइस प्रोडक्शंस</p>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              खेत की ताज़गी और परंपरा का स्वाद,
              <br />
              आपके घर तक।
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-white/40 text-xs font-semibold tracking-widest uppercase mb-4">
              त्वरित लिंक
            </p>
            <nav className="space-y-2">
              {[
                ["#price-list", "दाम सूची"],
                ["#order", "ऑर्डर करें"],
                ["#contact", "संपर्क"],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  className="block text-white/60 hover:text-white transition-smooth text-sm"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div>
            <p className="text-white/40 text-xs font-semibold tracking-widest uppercase mb-4">
              सोशल मीडिया
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer-instagram"
                className="footer-social-btn"
              >
                <span className="sr-only">Instagram पर फॉलो करें</span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a
                href="https://youtube.com/@yourchannel"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer-youtube"
                className="footer-social-btn"
              >
                <span className="sr-only">YouTube चैनल देखें</span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <button
                type="button"
                onClick={handleShare}
                data-ocid="share-btn"
                className="footer-social-btn"
                aria-label="शेयर करें"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                  <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-white/40 text-sm">
            © {year} सिद्धार्थ नगर राइस प्रोडक्शंस। Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white underline-offset-2 hover:underline transition-smooth"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── WhatsApp Float ──────────────────────────────────────────────────────────

function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919890523444"
      target="_blank"
      rel="noopener noreferrer"
      data-ocid="whatsapp-float"
      className="whatsapp-float"
    >
      <span className="sr-only">WhatsApp पर संपर्क करें</span>
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </a>
  );
}

// ─── App ───────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <StatsBanner />
      <PriceListSection />
      <GallerySection />
      <ProcessSection />
      <OrderSection />
      <PaymentSection />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
