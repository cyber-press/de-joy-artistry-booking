import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useSearchParams,
} from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Heart,
  Menu,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  LockKeyhole,
  RotateCcw,
  X,
} from "lucide-react";
import "./styles.css";
import { Admin, CartPage, CheckoutPage, CollectionPage, OrderSuccess, ProductPage, SearchPage, ShopInfo, StoreHome, StoreProvider, TrackOrder, useCart } from "./store";
import { client, booking } from "./config";
type BookingData = {
  service: string;
  shape: string;
  length: string;
  design: string;
  colour: string;
  customColour: string;
  date: string;
  name: string;
  phone: string;
  notes: string;
};
const fallback =
  "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=88";
const services = booking.services;
const designs = booking.designs;
const shapes = booking.shapes;
const lengths = booking.lengths;
const steps = booking.steps;
const swatches = booking.swatches;
const swatchHex = booking.swatchHex;
const whatsappNumber = client.whatsappNumber;
const whatsappUrl = (
  message = `Hello ${client.ownerName}, I would like to make a booking with ${client.brandName}.`,
) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
const imgError = (event: React.SyntheticEvent<HTMLImageElement>) => {
  event.currentTarget.onerror = null;
  event.currentTarget.src = fallback;
};

function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
      <RouteReset />
      <MotionEffects />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/book" element={<Book />} />
          <Route path="/store" element={<StoreHome />} />
          <Route path="/store/:slug" element={<ProductPage />} />
          <Route path="/collections/:handle" element={<CollectionPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="/track-order" element={<TrackOrder />} />
          <Route path="/shop/shipping" element={<ShopInfo type="shipping" />} />
          <Route path="/shop/returns" element={<ShopInfo type="returns" />} />
          <Route path="/shop/faq" element={<ShopInfo type="faq" />} />
          <Route path="/admin/*" element={<Admin />} />
          <Route path="/privacy" element={<Legal type="privacy" />} />
          <Route path="/terms" element={<Legal type="terms" />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <FloatingWhatsApp />
      <Footer />
      </StoreProvider>
    </BrowserRouter>
  );
}
function RouteReset() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    const titles: Record<string, string> = {
      "/": `${client.businessType} in ${client.city}`,
      "/services": "Nail Services",
      "/book": client.industry === "chef" ? "Book a Chef Experience" : "Book an Appointment",
      "/store": "Store",
      "/collections/all": "Shop all",
      "/search": "Search the store",
      "/cart": "Your bag",
      "/checkout": "Checkout",
      "/track-order": "Track your order",
      "/shop/shipping": "Shipping & delivery",
      "/shop/returns": "Returns",
      "/shop/faq": "FAQs",
      "/privacy": "Privacy Policy",
      "/terms": "Terms of Use",
    };
    document.title = `${titles[pathname] || `${client.businessType} in ${client.city}`} | ${client.brandName}`;
  }, [pathname]);
  return null;
}
function MotionEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    const items = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".service-card, .gallery-grid figure",
      ),
    );
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    items.forEach((item, index) => {
      item.classList.add("reveal-item");
      item.style.setProperty("--reveal-delay", `${(index % 3) * 80}ms`);
    });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}
function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">ABUJA'S BESPOKE NAIL EXPERIENCE</span>
            <h1>
              Confidence, crafted
              <br />
              <em>at your fingertips.</em>
            </h1>
            <p>
              From refined simplicity to bold self-expression, every {client.brandShort} set
              is designed to reflect your style and elevate how you feel.
            </p>
            <div className="hero-actions">
              <Link className="btn primary" to="/book">
                Book your signature set <ArrowRight />
              </Link>
              <Link className="text-link" to="/services">
                Explore the artistry <ArrowRight />
              </Link>
            </div>
            <div className="hero-trust">
              <span>
                <ShieldCheck />
                Health-first care
              </span>
              <span>
                <MessageCircle />
                Personal confirmation
              </span>
            </div>
          </div>
          <div className="hero-image">
            <img
              src="https://images.pexels.com/photos/16363470/pexels-photo-16363470.jpeg?auto=compress&cs=tinysrgb&w=1600"
              alt="Elegant glitter manicure styled against soft pink fabric"
              loading="eager"
              fetchPriority="high"
              onError={imgError}
            />
          </div>
        </div>
      </section>
      <section className="value-strip" aria-label="Service highlights">
        <div className="container">
          <span>
            <Heart />
            Personal artistry
          </span>
          <span>
            <ShieldCheck />
            Careful preparation
          </span>
          <span>
            <Clock3 />
            Simple six-step booking
          </span>
          <span>
            <Star />
            Premium finish
          </span>
        </div>
      </section>
      <section className="intro">
        <div className="container intro-grid">
          <div>
            <span className="section-label">THE STUDIO</span>
            <h2>
              Your vision,
              <br />
              <em>beautifully refined.</em>
            </h2>
          </div>
          <div>
            <p>
              From immaculate minimal finishes to detailed statement sets, every
              appointment is approached with patience, precision, and a clear
              understanding of the look you want to carry.
            </p>
            <Link className="text-link dark-link" to="/services">
              Discover our services <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
      <section className="philosophy">
        <div className="container philosophy-grid">
          <div className="philosophy-image">
            <img
              src="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=88"
              alt="Elegant manicure detail"
              loading="lazy"
              onError={imgError}
            />
          </div>
          <div className="philosophy-copy">
            <span className="section-label">THE {client.brandShort} STANDARD</span>
            <h2>
              Considered care.
              <br />
              Distinctive results.
            </h2>
            <p>
              We pair a health-conscious approach with thoughtful structure,
              balanced proportions, and a finish that complements your hands.
              Your service, shape, length, colour, and design direction are
              considered together.
            </p>
            <ul>
              <li>
                <Check />A guided consultation before confirmation
              </li>
              <li>
                <Check />
                Design choices matched to your lifestyle
              </li>
              <li>
                <Check />
                Direct communication with your nail artist
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="routing">
        <div className="container">
          <SectionHead
            label="FIND YOUR APPOINTMENT"
            title="Begin with the right service"
            text={`Choose the closest starting point. ${client.ownerName} will personally confirm the final details, timing, availability, and price.`}
          />
          <div className="route-grid">
            <article>
              <div className="route-media"><img src={services[2].image} alt="Sculpted nail extensions with a refined finish" loading="lazy" onError={imgError}/></div>
              <div className="route-card-copy">
              <span className="route-number" aria-hidden="true">01</span>
              <span className="section-label">STRUCTURE</span>
              <h2>Sculpted extensions &amp; refills</h2>
              <p>
                Custom acrylic and gel enhancements designed around your
                preferred length and everyday routine.
              </p>
              <Link to="/book?service=Acrylic">
                Build an extension appointment <ArrowRight />
              </Link>
              </div>
            </article>
            <article>
              <div className="route-media"><img src={services[3].image} alt="Glossy gel manicure and natural nail care" loading="lazy" onError={imgError}/></div>
              <div className="route-card-copy">
              <span className="route-number" aria-hidden="true">02</span>
              <span className="section-label">ESSENTIALS</span>
              <h2>Gel &amp; natural nail care</h2>
              <p>
                Polished colour, careful grooming, and refined finishes for
                hands and feet.
              </p>
              <Link to="/book?service=Gel">
                Build a gel appointment <ArrowRight />
              </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="journey">
        <div className="container">
          <header>
            <span className="section-label">YOUR BOOKING JOURNEY</span>
            <h2>Designed to feel effortless</h2>
            <p>
              Make your selections at your pace. Your request opens in WhatsApp,
              ready for {client.ownerName} to review personally.
            </p>
          </header>
          <div className="journey-grid">
            <article>
              <span aria-hidden="true">01</span>
              <h3>Choose your foundation</h3>
              <p>
                Select the service, shape, and length that best matches your
                vision.
              </p>
            </article>
            <article>
              <span aria-hidden="true">02</span>
              <h3>Define your direction</h3>
              <p>
                Add your design, colour, preferred date, and any helpful notes.
              </p>
            </article>
            <article>
              <span aria-hidden="true">03</span>
              <h3>Confirm with {client.ownerName}</h3>
              <p>
                Send the prepared request on WhatsApp and receive availability
                and final pricing.
              </p>
            </article>
          </div>
          <div className="center-action">
            <Link className="btn primary" to="/book">
              Start your booking <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
      <section className="final-cta">
        <div className="container">
          <span className="section-label">YOUR NEXT SET STARTS HERE</span>
          <h2>
            Ready to create something
            <br />
            <em>beautifully yours?</em>
          </h2>
          <p>
            Build your request in a few minutes. No payment is taken online.
          </p>
          <div>
            <Link className="btn light" to="/book">
              Book an appointment <ArrowRight />
            </Link>
            <a
              className="text-link light-link"
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
            >
              Chat with {client.ownerName} <MessageCircle />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
function Services() {
  return (
    <>
      <PageIntro
        label="SERVICES & INSPIRATION"
        title="Choose your starting point"
        text={`Select a service and explore a design direction. Your exact set and final price are confirmed personally with ${client.ownerName}.`}
      />
      <section className="page-section services-editorial" aria-labelledby="services-grid-heading">
        <div className="container services-container">
          <header className="services-heading">
            <span className="section-label">THE {client.brandShort} EXPERIENCE</span>
            <h2 id="services-grid-heading">Artistry for every detail.</h2>
            <p>Explore considered nail services shaped around your style, comfort, and occasion.</p>
          </header>
          <div className="service-grid">
            {services.map((item, index) => (
              <Link
                to={`/book?service=${encodeURIComponent(item.name)}`}
                className="service-card"
                key={item.name}
              >
                <div className="service-media">
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <img
                    src={item.image}
                    alt={`${item.name} service by ${client.brandName}`}
                    onError={imgError}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="service-copy">
                  <h2>{item.name}</h2>
                  <p>{item.description}</p>
                  {item.price ? <span className="service-price">From ₦{(item.price / 100).toLocaleString("en-NG")}</span> : null}
                  <span className="service-action">Book this service <ArrowRight /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="gallery-section">
        <div className="container">
          <SectionHead
            label="INSPIRATION"
            title="Find your direction"
            text={`Choose a look as your starting point, bring your own reference, or leave the creative direction to ${client.ownerName}.`}
          />
          <div className="gallery-grid">
            {designs.map((item) => (
              <figure key={item.name}>
                <img
                  src={item.image}
                  alt={item.name}
                  onError={imgError}
                />
                <figcaption>
                  <b>{item.name}</b>
                  <span>{item.description}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="center-action">
            <Link className="btn primary" to="/book">
              Build your set <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
function ReserveForm() {
  const r = booking.reservations!;
  const now = new Date();
  const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  const [date, setDate] = useState(todayStr),
    [time, setTime] = useState("7:00 PM"),
    [party, setParty] = useState(r.party[1] ?? r.party[0]),
    [seating, setSeating] = useState(r.seating[0]),
    [occasion, setOccasion] = useState(r.occasions[0]),
    [name, setName] = useState(""),
    [phone, setPhone] = useState(""),
    [notes, setNotes] = useState(""),
    [error, setError] = useState("");
  const dateLabel = date
    ? new Date(`${date}T12:00:00`).toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Not chosen yet";
  const phoneOk = /^\+?[0-9 ()-]{10,20}$/.test(phone.trim());
  const ready = !!(date && time && name.trim() && phoneOk);
  useEffect(() => {
    setError("");
  }, [date, time, party, seating, occasion, name, phone, notes]);
  const message = `Hello ${client.ownerName}, I would like to make a reservation at ${client.brandName}.\n\nRESERVATION\nDate: ${dateLabel}\nTime: ${time || "Not chosen yet"}\nParty size: ${party}\nSeating: ${seating}\nOccasion: ${occasion}\n\nName: ${name}\nPhone: ${phone || "Not provided"}\nSpecial requests: ${notes || "None"}\n\nPlease confirm if this table is available.`;
  const attempt = () => {
    if (!date) return setError("Choose the date for your reservation.");
    if (date < todayStr)
      return setError("Choose today or a future date for your reservation.");
    if (!time) return setError("Choose a time for your reservation.");
    if (!name.trim()) return setError("Enter your name before preparing the request.");
    if (!phoneOk)
      return setError("Enter a valid WhatsApp number, including the country code.");
    setError("");
  };
  const chips = (
    items: string[],
    value: string,
    pick: (v: string) => void,
    extra = "",
  ) => (
    <div className={`chip-row ${extra}`}>
      {items.map((item) => (
        <button
          type="button"
          key={item}
          className={value === item ? "selected" : ""}
          aria-pressed={value === item}
          onClick={() => pick(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
  return (
    <div className="wizard-layout">
      <section className="wizard-main">
        <div className="reserve-hero">
          <img src={r.image} alt="" onError={imgError} />
          <div>
            <span>{client.brandName}</span>
            <b>Reservations · {client.city}</b>
          </div>
        </div>
        <Panel
          title="Reserve a table"
          text={`Pick a date, a time and your party size. ${client.ownerName} confirms every reservation personally.`}
        >
          <div className="reserve-fields">
            <div className="reserve-top">
              <div>
                <label className="reserve-label" htmlFor="res-date">
                  Date
                </label>
                <input
                  id="res-date"
                  type="date"
                  min={todayStr}
                  value={date}
                  onChange={(e: any) => setDate(e.target.value)}
                />
              </div>
              <div>
                <label className="reserve-label" htmlFor="res-party">
                  Party size
                </label>
                <select
                  id="res-party"
                  value={party}
                  onChange={(e: any) => setParty(e.target.value)}
                >
                  {r.party.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <span className="reserve-label">Lunch</span>
            {chips(r.lunch, time, setTime, "time-row")}
            <span className="reserve-label">Dinner</span>
            {chips(r.dinner, time, setTime, "time-row")}
            <span className="reserve-label">Seating</span>
            {chips(r.seating, seating, setSeating)}
            <span className="reserve-label">Occasion</span>
            {chips(r.occasions, occasion, setOccasion)}
          </div>
        </Panel>
        <Panel
          title="Your details"
          text={`So ${client.ownerName} can confirm your table and reach you.`}
        >
          <div className="details">
            <input
              value={name}
              onChange={(e: any) => setName(e.target.value)}
              placeholder="Your name"
              aria-label="Your name"
              aria-required="true"
              autoComplete="name"
            />
            <input
              value={phone}
              onChange={(e: any) => setPhone(e.target.value)}
              placeholder="WhatsApp number, with country code"
              aria-label="WhatsApp number, with country code"
              aria-required="true"
              autoComplete="tel"
            />
            <textarea
              value={notes}
              onChange={(e: any) => setNotes(e.target.value)}
              placeholder="Special requests: window seat, a cake, allergies, anything we should know"
              aria-label="Special requests"
              rows={3}
            />
          </div>
        </Panel>
        {error && (
          <div className="form-error" role="alert">
            {error}
          </div>
        )}
        <div className="wizard-actions">
          <span />
          {ready ? (
            <a
              className="btn whatsapp"
              href={whatsappUrl(message)}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle /> Send reservation to {client.ownerName}
            </a>
          ) : (
            <button type="button" className="btn whatsapp" onClick={attempt}>
              <MessageCircle /> Prepare reservation request
            </button>
          )}
        </div>
        <p className="reserve-trust">
          No payment is taken for a reservation. If you need to cancel or move
          your table, please give at least 24 hours notice.
        </p>
      </section>
      <aside
        className="booking-summary"
        aria-label="Reservation summary"
        aria-live="polite"
      >
        <span className="section-label">YOUR RESERVATION</span>
        <img src={r.image} alt="The dining room" onError={imgError} />
        <h2>Table reservation</h2>
        <span className="summary-status">
          <i /> Reservation request · Not confirmed yet
        </span>
        <dl>
          <div>
            <dt>Date</dt>
            <dd>{dateLabel}</dd>
          </div>
          <div>
            <dt>Time</dt>
            <dd>{time || "Not chosen yet"}</dd>
          </div>
          <div>
            <dt>Party size</dt>
            <dd>{party}</dd>
          </div>
          <div>
            <dt>Seating</dt>
            <dd>{seating}</dd>
          </div>
          <div>
            <dt>Occasion</dt>
            <dd>{occasion}</dd>
          </div>
          {name.trim() && (
            <div>
              <dt>Name</dt>
              <dd>{name}</dd>
            </div>
          )}
        </dl>
        <small className="summary-disclaimer">
          Sending this form opens WhatsApp with your reservation request. Your
          table is confirmed only after {client.ownerName} replies.
        </small>
      </aside>
    </div>
  );
}
function Book() {
  const [params] = useSearchParams();
  const requestedService = params.get("service");
  const showReserve =
    params.get("view") === "reservations" && !!booking.reservations;
  const initialService = services.some((item) => item.name === requestedService)
    ? requestedService!
    : booking.defaultService;
  const [step, setStep] = useState(0),
    [service, setService] = useState(initialService),
    [shape, setShape] = useState(booking.defaults.shape),
    [length, setLength] = useState(booking.defaults.length),
    [design, setDesign] = useState(booking.defaults.design),
    [colour, setColour] = useState(booking.defaults.colour),
    [customColour, setCustomColour] = useState(""),
    [date, setDate] = useState(""),
    [name, setName] = useState(""),
    [phone, setPhone] = useState(""),
    [notes, setNotes] = useState(""),
    [copied, setCopied] = useState(false),
    [error, setError] = useState("");
  const today = (() => { const n = new Date(); return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`; })();
  useEffect(() => { setError(""); }, [date, name, phone, service, shape, length, design, colour, customColour, notes]);
  const selected = services.find((x) => x.name === service)!;
  const selectedDesign = designs.find((x) => x.name === design)!;
  const state: BookingData = {
    service,
    shape,
    length,
    design,
    colour,
    customColour,
    date,
    name,
    phone,
    notes,
  };
  const summary = useMemo(
    () =>
      `Hello ${client.ownerName}, I would like to request a booking with ${client.brandName}.\n\nName: ${name}\nPhone: ${phone || "Not provided"}\nPreferred date: ${date ? new Date(`${date}T12:00:00`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : "Not selected"}\n\nMY SELECTION\n${booking.steps[0]}: ${service}\n${booking.steps[1]}: ${shape}\n${booking.steps[2]}: ${length}\n${booking.steps[3]}: ${design}\n${booking.finishLabel}: ${customColour || colour}\n\n${booking.referenceLine}\n\nNotes: ${notes || "None"}\n\nPlease confirm availability and the final price.`,
    [
      name,
      phone,
      date,
      service,
      shape,
      length,
      design,
      colour,
      customColour,
      notes,
      selected.image,
      selectedDesign.image,
    ],
  );
  const validate = (target: number) => {
    if (target > 4 && !date)
      return "Choose your preferred date before continuing.";
    if (target > 4 && date < today)
      return `Choose today or a future date for your ${booking.requestNoun} request.`;
    if (target > 5 && !name.trim())
      return "Enter your name before preparing the request.";
    if (target > 5 && !/^\+?[0-9 ()-]{10,20}$/.test(phone.trim()))
      return "Enter a valid WhatsApp number, including the country code.";
    return "";
  };
  const go = (target: number) => {
    const issue = validate(target);
    if (issue) {
      setError(issue);
      return;
    }
    setError("");
    setStep(Math.max(0, Math.min(5, target)));
    document
      .querySelector(".booking-shell")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const copy = async () => {
    const issue = validate(6);
    if (issue) {
      setError(issue);
      return;
    }
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setError("");
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setError(
        "Copying was blocked. Select and copy the booking summary below.",
      );
    }
  };
  const reset = () => {
    setStep(0);
    setService(initialService);
    setShape(booking.defaults.shape);
    setLength(booking.defaults.length);
    setDesign(booking.defaults.design);
    setColour(booking.defaults.colour);
    setCustomColour("");
    setDate("");
    setName("");
    setPhone("");
    setNotes("");
    setError("");
  };
  return (
    <>
      <PageIntro
        label="BOOKING ENQUIRY"
        title={showReserve ? "Reservations" : "Build your appointment"}
        text={
          showReserve
            ? `Pick a date, a time and your party size, and ${client.ownerName} confirms your table personally. No payment is taken for a reservation.`
            : `A guided six-step booking request designed for clarity. Your preferred date and final price are confirmed personally with ${client.ownerName}.`
        }
      />
      <div className="booking-assurance" aria-label="Booking assurances">
        <span><Clock3 /> About 3 minutes</span>
        <span><MessageCircle /> Confirmed personally</span>
        <span><LockKeyhole /> No payment required</span>
      </div>
      <section className="book-section">
        <div className="booking-shell">
          {booking.reservations && (
            <div className="book-tabs" role="tablist" aria-label="Booking type">
              <Link to="/book" className={!showReserve ? "active" : ""}>
                Book a service
              </Link>
              <Link
                to="/book?view=reservations"
                className={showReserve ? "active" : ""}
              >
                Reserve a table
              </Link>
            </div>
          )}
          {booking.reservations && (
            <div className={showReserve ? "" : "hidden"}>
              <ReserveForm />
            </div>
          )}
          <div className={showReserve ? "hidden" : ""}>
          <div className="progress-head" aria-label={`Booking progress, step ${step + 1} of 6`}>
            <div>
              <span>{steps[step]}</span>
              <b>Step {step + 1} of 6</b>
            </div>
            <div
              className="meter"
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={6}
              aria-valuenow={step + 1}
            >
              <i style={{ width: `${((step + 1) / 6) * 100}%` }} />
            </div>
            <nav aria-label="Booking progress">
              {steps.map((item, index) => (
                <button
                  type="button"
                  className={
                    index === step ? "active" : index < step ? "done" : ""
                  }
                  onClick={() => go(index)}
                  aria-current={index === step ? "step" : undefined}
                  key={item}
                >
                  <span>{index < step ? <Check /> : index + 1}</span>
                  {item}
                </button>
              ))}
            </nav>
          </div>
          <div className="wizard-layout">
            <section className="wizard-main">
              <div className="wizard-kicker">
                <span>STEP {String(step + 1).padStart(2, "0")}</span>
                <button type="button" onClick={reset}><RotateCcw /> Start over</button>
              </div>
              <BookingStep
                step={step}
                data={state}
                setService={setService}
                setShape={setShape}
                setLength={setLength}
                setDesign={setDesign}
                setColour={setColour}
                setCustomColour={setCustomColour}
                setDate={setDate}
                setName={setName}
                setPhone={setPhone}
                setNotes={setNotes}
              />
              {error && (
                <div className="form-error" role="alert">
                  {error}
                </div>
              )}
              <div className="wizard-actions">
                {step > 0 ? (
                  <button
                    type="button"
                    className="btn secondary"
                    onClick={() => go(step - 1)}
                  >
                    <ChevronLeft /> Back
                  </button>
                ) : (
                  <span />
                )}
                {step < 5 ? (
                  <button
                    type="button"
                    className="btn primary"
                    onClick={() => go(step + 1)}
                  >
                    Continue <ChevronRight />
                  </button>
                ) : name.trim() && date ? (
                  <a
                    className="btn whatsapp"
                    href={whatsappUrl(summary)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle /> Send to {client.ownerName} on WhatsApp
                  </a>
                ) : (
                  <button
                    type="button"
                    className="btn whatsapp"
                    onClick={() => go(6)}
                  >
                    <MessageCircle /> Prepare WhatsApp request
                  </button>
                )}
              </div>
              {step === 5 && (
                <div className="final-tools">
                  <button type="button" className="copy-link" onClick={copy}>
                    {copied ? <Check /> : null}
                    {copied ? "Request copied" : "Copy request instead"}
                  </button>
                  <details className="request-preview">
                    <summary>Review booking message</summary>
                    <pre>{summary}</pre>
                  </details>
                </div>
              )}
            </section>
            <aside className="booking-summary" aria-label="Summary of your request" aria-live="polite">
              <span className="section-label">LIVE SUMMARY</span>
              <img
                src={selected.image}
                alt={`${service} selection`}
                onError={imgError}
              />
              <h2>{service}</h2>
              {selected.price ? <span className="summary-price">From ₦{(selected.price / 100).toLocaleString("en-NG")}</span> : null}
              <span className="summary-status"><i /> {booking.summaryStatus}</span>
              <dl>
                <div>
                  <dt>{steps[1]}</dt>
                  <dd>{shape}</dd>
                </div>
                <div>
                  <dt>{steps[2]}</dt>
                  <dd>{length}</dd>
                </div>
                <div>
                  <dt>{steps[3]}</dt>
                  <dd>{design}</dd>
                </div>
                <div>
                  <dt>{booking.finishLabel}</dt>
                  <dd>{customColour || colour}</dd>
                </div>
                <div>
                  <dt>Preferred date</dt>
                  <dd>{date ? new Date(`${date}T12:00:00`).toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" }) : "Not selected"}</dd>
                </div>
              </dl>
              <p className="summary-note">
                <Sparkles /> Final price is provided after {client.ownerName} reviews your
                choices.
              </p>
              <small className="summary-disclaimer">Submitting this form sends {/^[aeiou]/i.test(booking.requestNoun) ? "an" : "a"} {booking.requestNoun} request. Your booking is confirmed only after {client.ownerName} replies.</small>
            </aside>
          </div>
          </div>
        </div>
      </section>
    </>
  );
}
function BookingStep(p: any) {
  const d = p.data as BookingData;
  if (p.step === 0)
    return (
      <Panel title={booking.panels[0].title} text={booking.panels[0].text}>
        <div className="option-grid">
          {services.map((item) => (
            <Option
              selected={d.service === item.name}
              onClick={() => p.setService(item.name)}
              image={item.image}
              title={item.name}
              text={item.description}
              key={item.name}
            />
          ))}
        </div>
      </Panel>
    );
  if (p.step === 1)
    return (
      <Panel
        title={booking.panels[1].title}
        text={booking.panels[1].text}
      >
        <div className="shape-grid">
          {shapes.map((item, index) => (
            <button
              type="button"
              className={d.shape === item ? "selected" : ""}
              onClick={() => p.setShape(item)}
              aria-pressed={d.shape === item}
              key={item}
            >
              {booking.showShapeVisuals && <span className={`nail shape-${index}`} />}
              <b>{item}</b>
              {d.shape === item && (
                <i>
                  <Check />
                </i>
              )}
            </button>
          ))}
        </div>
      </Panel>
    );
  if (p.step === 2)
    return (
      <Panel
        title={booking.panels[2].title}
        text={booking.panels[2].text}
      >
        <div className="length-grid">
          {lengths.map((item, index) => (
            <button
              type="button"
              className={d.length === item ? "selected" : ""}
              onClick={() => p.setLength(item)}
              aria-pressed={d.length === item}
              key={item}
            >
              {booking.showShapeVisuals && <span style={{ height: 38 + index * 18 }} />}
              <b>{item}</b>
              <small>
                {booking.lengthHints[index]}
              </small>
              {d.length === item && (
                <i>
                  <Check />
                </i>
              )}
            </button>
          ))}
        </div>
      </Panel>
    );
  if (p.step === 3)
    return (
      <Panel
        title={booking.panels[3].title}
        text={booking.panels[3].text}
      >
        <div className="design-grid">
          {designs.map((item) => (
            <Option
              selected={d.design === item.name}
              onClick={() => p.setDesign(item.name)}
              image={item.image}
              title={item.name}
              text={item.description}
              key={item.name}
            />
          ))}
        </div>
        <div className="colour">
          <label htmlFor="custom-choice">{booking.finishTitle}</label>
          <div className={booking.finishStyle === "chips" ? "chips" : undefined}>
            {swatches.map((item, index) =>
              booking.finishStyle === "chips" ? (
                <button
                  type="button"
                  className={
                    d.colour === item && !d.customColour ? "selected" : ""
                  }
                  aria-pressed={d.colour === item && !d.customColour}
                  onClick={() => {
                    p.setColour(item);
                    p.setCustomColour("");
                  }}
                  key={item}
                >
                  {item}
                </button>
              ) : (
                <button
                  type="button"
                  className={
                    d.colour === item && !d.customColour ? "selected" : ""
                  }
                  aria-label={item}
                  aria-pressed={d.colour === item && !d.customColour}
                  style={{ background: swatchHex[index] }}
                  onClick={() => {
                    p.setColour(item);
                    p.setCustomColour("");
                  }}
                  key={item}
                />
              ),
            )}
          </div>
          <input
            id="custom-choice"
            value={d.customColour}
            onChange={(e: any) => p.setCustomColour(e.target.value)}
            placeholder={booking.finishPlaceholder}
          />
        </div>
      </Panel>
    );
  if (p.step === 4)
    return (
      <Panel
        title="Choose a preferred date"
        text={`Your date is a request until ${client.ownerName} confirms availability.`}
      >
        <label className="date-field">
          <CalendarDays />
          <span>
            <small>PREFERRED DATE *</small>
            <input
              required
              type="date"
              min={(() => { const n = new Date(); return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`; })()}
              value={d.date}
              onChange={(e: any) => p.setDate(e.target.value)}
            />
          </span>
        </label>
        <Info
          icon={<Sparkles />}
          title="Personal confirmation"
          text={`${client.ownerName} will review your date and confirm availability on WhatsApp.`}
        />
      </Panel>
    );
  return (
    <Panel
      title="Your details"
      text="Add the contact information for your booking request."
    >
      <div className="details">
        <label>
          <span>Full name *</span>
          <input
            required
            autoComplete="name"
            value={d.name}
            onChange={(e: any) => p.setName(e.target.value)}
            placeholder="Your full name"
          />
        </label>
        <label>
          <span>WhatsApp number *</span>
          <input
            required
            inputMode="tel"
            autoComplete="tel"
            value={d.phone}
            onChange={(e: any) => p.setPhone(e.target.value)}
            placeholder="+234 800 000 0000"
            aria-describedby="phone-help"
          />
          <small id="phone-help">Include your country code so {client.ownerName} can confirm your {booking.requestNoun}.</small>
        </label>
        <label className="wide">
          <span>Notes or inspiration</span>
          <textarea
            value={d.notes}
            onChange={(e: any) => p.setNotes(e.target.value)}
            placeholder={booking.notesPlaceholder}
          />
        </label>
      </div>
      <Info
        icon={<MessageCircle />}
        title="Personal, not automated"
        text={`Your details prepare one WhatsApp message. No payment is taken and no ${booking.requestNoun} is confirmed until ${client.ownerName} replies.`}
      />
    </Panel>
  );
}
function Option({
  selected,
  onClick,
  image,
  title,
  text,
}: {
  selected: boolean;
  onClick: () => void;
  image: string;
  title: string;
  text: string;
}) {
  return (
    <button
      type="button"
      className={selected ? "selected" : ""}
      onClick={onClick}
      aria-pressed={selected}
    >
      <img src={image} alt="" onError={imgError} />
      <span>
        <b>{title}</b>
        <small>{text}</small>
      </span>
      {selected && (
        <i>
          <Check />
        </i>
      )}
    </button>
  );
}
function Panel({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children: React.ReactNode;
}) {
  return (
    <div className="panel">
      <header>
        <h2>{title}</h2>
        <p>{text}</p>
      </header>
      {children}
    </div>
  );
}
function Info({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="info">
      {icon}
      <p>
        <b>{title}</b>
        <span>{text}</span>
      </p>
    </div>
  );
}
function PageIntro({
  label,
  title,
  text,
}: {
  label: string;
  title: string;
  text: string;
}) {
  return (
    <section className="page-hero">
      <div className="container">
        <span className="section-label">{label}</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}
function SectionHead({
  label,
  title,
  text,
}: {
  label: string;
  title: string;
  text: string;
}) {
  return (
    <header className="section-head">
      <span className="section-label">{label}</span>
      <h2>{title}</h2>
      <p>{text}</p>
    </header>
  );
}
function Header() {
  const { lines } = useCart();
  const bagCount = lines.reduce((total, line) => total + line.quantity, 0);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { pathname } = location;
  const onReserve =
    pathname === "/book" &&
    new URLSearchParams(location.search).get("view") === "reservations";
  useEffect(() => setOpen(false), [pathname, location.search]);
  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="logo" to="/" aria-label={`${client.brandName} home`}>
          <span className="logo-mark"><b>{client.brandShort}</b><i /></span>
          <span>{client.brandSuffix}</span>
        </Link>
        <nav aria-label="Primary navigation">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/book" className={({ isActive }) => (isActive && !onReserve ? "active" : "")}>Booking</NavLink>
          {client.industry === "chef" && (
            <NavLink to="/book?view=reservations" className={() => (onReserve ? "active" : "")}>Reservations</NavLink>
          )}
          <NavLink to="/store">Store</NavLink>
        </nav>
        <div className="header-actions">
          <Link className="header-book" to="/book">Book now <ArrowRight /></Link>
          <Link className="header-cart" to="/cart" aria-label={`Shopping bag with ${bagCount} ${bagCount === 1 ? "item" : "items"}`}>
            <ShoppingBag /><b>Bag</b>{bagCount > 0 && <span aria-live="polite">{bagCount}</span>}
          </Link>
          <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close menu" : "Open menu"}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <nav
        id="mobile-navigation"
        className={`mobile-nav ${open ? "open" : ""}`}
        aria-label="Mobile navigation"
      >
        <NavLink to="/">Home</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/book" className={({ isActive }) => (isActive && !onReserve ? "active" : "")}>Booking</NavLink>
          {client.industry === "chef" && (
            <NavLink to="/book?view=reservations" className={() => (onReserve ? "active" : "")}>Reservations</NavLink>
          )}
        <NavLink to="/store">Store</NavLink>
        <NavLink to="/cart">Bag ({bagCount})</NavLink>
      </nav>
    </header>
  );
}
function FloatingWhatsApp() {
  return (
    <a
      className="floating-whatsapp"
      href={whatsappUrl()}
      target="_blank"
      rel="noreferrer"
      aria-label={`Chat with ${client.brandName} on WhatsApp`}
    >
      <MessageCircle />
      <span>Chat with {client.ownerName}</span>
    </a>
  );
}
function Legal({ type }: { type: "privacy" | "terms" }) {
  const privacy = type === "privacy";
  return (
    <>
      <PageIntro
        label="CLIENT INFORMATION"
        title={privacy ? "Privacy policy" : "Terms of use"}
        text={`Effective September 11, 2026. This notice explains ${privacy ? "how booking information is handled" : "the conditions for using this booking website"}.`}
      />
      <article className="legal container">
        {privacy ? (
          <>
            <h2>Information you choose to share</h2>
            <p>
              This website prepares a booking message from the name, contact
              number, {booking.requestNoun} preferences, and notes you enter. The current
              website does not create an account, process payment, or store your
              form entries in its own database.
            </p>
            <h2>WhatsApp communication</h2>
            <p>
              When you choose to send your request, WhatsApp opens with your
              booking details. Your communication is then handled through
              WhatsApp and is subject to its own privacy practices.
            </p>
            <h2>How information is used</h2>
            <p>
              Information you send is used to review your request, discuss the
              service, confirm availability and price, and communicate about
              your {booking.requestNoun}.
            </p>
            <h2>Your choices</h2>
            <p>
              You may decide not to include optional details. To ask about
              information previously shared, contact {client.ownerName} through the WhatsApp
              link provided on this website.
            </p>
          </>
        ) : (
          <>
            <h2>Booking requests</h2>
            <p>
              Submitting or sending a request does not guarantee a confirmed {booking.requestNoun}.
              A booking is confirmed only after {client.ownerName} responds with availability
              and any required next steps.
            </p>
            <h2>Services and pricing</h2>
            <p>
              Images and service descriptions are provided as inspiration. Final
              {client.industry === "chef" ? "menu" : "design"} suitability, timing, and price depend on the selected
              service and are confirmed directly with {client.ownerName}.
            </p>
            <h2>Client responsibility</h2>
            <p>
              Please provide accurate contact and booking information and
              disclose any relevant conditions, allergies or sensitivities before
              service. Do not rely on this website for medical advice.
            </p>
            <h2>Website use</h2>
            <p>
              You may use this website for genuine {booking.requestNoun} enquiries.
              Content and branding may not be copied or republished without
              permission from {client.brandName}.
            </p>
          </>
        )}
      </article>
    </>
  );
}
function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-cta">
        <div>
          <span className="section-label">{booking.footerCta.label}</span>
          <h2>{booking.footerCta.heading}</h2>
        </div>
        <div className="footer-cta-actions">
          <Link className="btn footer-book" to="/book">{booking.footerCta.button} <ArrowRight /></Link>
          {booking.reservations && (<Link className="footer-cta-alt" to="/book?view=reservations">or reserve a table instead <ArrowRight /></Link>)}
        </div>
      </div>
      <div className={`footer-inner${booking.footerInfo ? " has-info" : ""}`}>
        <div className="footer-brand">
          <Link className="logo footer-logo" to="/" aria-label={`${client.brandName} home`}>
            <b>{client.brandShort}</b><span>{client.brandSuffix}</span>
          </Link>
          <p>{booking.footerBlurb}</p>
          <a className="footer-contact" href={whatsappUrl()} target="_blank" rel="noreferrer"><MessageCircle /> Chat with {client.ownerName} on WhatsApp · {client.whatsappDisplay}</a>
        </div>
        <nav className="footer-column" aria-label="Explore">
          <b>Explore</b><Link to="/">Home</Link><Link to="/services">Services</Link><Link to="/book">Booking</Link>{booking.reservations && (<Link to="/book?view=reservations">Reservations</Link>)}<Link to="/store">Store</Link>
        </nav>
        <nav className="footer-column" aria-label="Shop collections">
          <b>Shop</b><Link to="/collections/all">Shop all</Link>{booking.storeNav.map((item) => (<Link to={`/collections/${item.handle}`} key={item.handle}>{item.label}</Link>))}<Link to="/track-order">Track order</Link>
        </nav>
        <nav className="footer-column" aria-label="Client care">
          <b>Client care</b><Link to="/shop/shipping">Shipping</Link><Link to="/shop/returns">Returns</Link><Link to="/shop/faq">FAQs</Link><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link>
        </nav>
        {booking.footerInfo && (
          <div className="footer-column footer-info">
            <b>{booking.footerInfo.title}</b>
            {booking.footerInfo.lines.map((line) => (<span key={line}>{line}</span>))}
          </div>
        )}
      </div>
      <div className="footer-bottom">
        <small>© 2026 {client.brandName} · {client.city}, {client.country}</small>
        <span><ShieldCheck /> Personally confirmed by {client.ownerName}</span>
        <small>Website technology by PressCreates LLC</small>
      </div>
    </footer>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
