import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Flame,
  Home,
  MapPin,
  Menu,
  MessageSquareText,
  Phone,
  Shirt,
  Sparkles,
  Star,
  Wind,
  X,
} from 'lucide-react';
import './styles.css';

const phoneDisplay = '(507) 532-2626';
const phoneHref = 'tel:+15075322626';

const services = [
  {
    icon: Sparkles,
    name: 'Carpet Cleaning',
    kicker: 'For a softer, fresher home',
    copy: 'Deep cleaning for everyday soil, stubborn spots, pet messes and the rooms your family uses most.',
    prompt: 'Carpet cleaning',
  },
  {
    icon: Wind,
    name: 'Air Duct Cleaning',
    kicker: 'A cleaner start for your air',
    copy: 'Clear built-up dust and debris from the system that circulates air throughout your home.',
    prompt: 'Air duct cleaning',
  },
  {
    icon: Flame,
    name: 'Dryer Vent Cleaning',
    kicker: 'Help your dryer breathe easier',
    copy: 'Remove lint buildup that can slow drying, waste energy and create an avoidable fire risk.',
    prompt: 'Dryer vent cleaning',
  },
  {
    icon: Building2,
    name: 'Janitorial Services',
    kicker: 'A better welcome for your business',
    copy: 'Dependable, flexible cleaning plans for offices, facilities and commercial spaces of all sizes.',
    prompt: 'Janitorial services',
  },
  {
    icon: Shirt,
    name: 'Garment Care',
    kicker: 'Care for what you wear',
    copy: 'Dry cleaning and careful attention for suits, formalwear, coats, comforters and everyday favorites.',
    prompt: 'Garment care',
  },
  {
    icon: Home,
    name: 'Move-In & Deep Cleaning',
    kicker: 'Ready for the next chapter',
    copy: 'Detailed cleaning for homes, remodels and fresh starts—including walls, cabinets, floors and more.',
    prompt: 'Move-in or deep cleaning',
  },
];

const reviews = [
  {
    quote: 'Positive experience from start to finish. They were very mindful of my time and called before they left to let me know they were coming.',
    name: 'Stephanie Gundermann',
    service: 'Air duct cleaning',
  },
  {
    quote: 'They were accommodating, working around the electrician and plumber. They did ceilings, walls, floors and cabinets—and fit us in before move-in.',
    name: 'Cathy Besse',
    service: 'New-home cleaning',
  },
  {
    quote: 'There has never been a stain too tough. They do fantastic work here—from my formal clothes to my down comforter.',
    name: 'Maggie D.',
    service: 'Garment care',
  },
  {
    quote: 'They were amazing, super pleasant, and went the extra mile. They got my dry cleaning done in a couple of hours.',
    name: 'Jay Steigelman',
    service: 'Dry cleaning',
  },
];

const faqs = [
  {
    q: 'What areas do you serve?',
    a: 'Mid-West Cleaners is based in Marshall and serves homes and businesses across the surrounding southwest Minnesota area. Call with your location and we’ll quickly confirm availability.',
  },
  {
    q: 'How do I get an estimate?',
    a: 'Call us or use the quick quote form. Tell us what needs cleaning, the approximate size or number of rooms, and any special concerns. We’ll follow up to confirm the scope and price.',
  },
  {
    q: 'Can you help with pet stains and odors?',
    a: 'Yes. We handle common pet spots and odor concerns as part of carpet cleaning. Let us know what happened and how long the spot has been there so we can recommend the right approach.',
  },
  {
    q: 'Do you clean for businesses?',
    a: 'Yes. We offer commercial carpet care and customizable janitorial service for offices, facilities and other local businesses, with scheduling built around your operation.',
  },
];

function Brand({ light = false }) {
  return (
    <a className={`brand ${light ? 'brand--light' : ''}`} href="#top" aria-label="Mid-West Cleaners home">
      <span className="brand-mark" aria-hidden="true">MW</span>
      <span className="brand-name">
        <strong>MID-WEST</strong>
        <small>CLEANERS <i>INC.</i></small>
      </span>
    </a>
  );
}

function QuoteModal({ open, onClose, initialService = '' }) {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) setSubmitted(false);
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    const closeOnEscape = (event) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [onClose]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <section className="quote-modal" role="dialog" aria-modal="true" aria-label="Request a free quote">
        <button className="modal-close" onClick={onClose} aria-label="Close quote form"><X size={20} /></button>
        {!submitted ? (
          <>
            <span className="eyebrow">FAST, FRIENDLY ESTIMATE</span>
            <h2>What can we clean for you?</h2>
            <p>Share a few details. Chad, Brenda or a team member will follow up to confirm the job.</p>
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
              <label>
                Service needed
                <select defaultValue={initialService} required>
                  <option value="" disabled>Choose a service</option>
                  {services.map(({ name, prompt }) => <option key={prompt} value={prompt}>{name}</option>)}
                  <option value="Something else">Something else</option>
                </select>
              </label>
              <div className="form-row">
                <label>First name<input name="name" placeholder="Your name" required /></label>
                <label>Phone<input name="phone" type="tel" placeholder="(507) 000-0000" required /></label>
              </div>
              <label>
                Tell us about the job
                <textarea rows="4" placeholder="Rooms, building size, stains, preferred timing…" required />
              </label>
              <button className="button button--primary button--wide" type="submit">Send quote request <ArrowRight size={17} /></button>
              <small className="form-note">No spam. No pressure. Just a helpful local follow-up.</small>
            </form>
          </>
        ) : (
          <div className="success-state">
            <span className="success-icon"><Check /></span>
            <span className="eyebrow">REQUEST READY</span>
            <h2>Thanks—we’ll take it from here.</h2>
            <p>This concept form is ready to connect to email or a CRM. For immediate service, call Mid-West Cleaners now.</p>
            <a className="button button--primary button--wide" href={phoneHref}><Phone size={17} /> Call {phoneDisplay}</a>
          </div>
        )}
      </section>
    </div>
  );
}

function Header({ onQuote }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span><MapPin size={14} /> Proudly serving Marshall &amp; southwest Minnesota</span>
          <a href={phoneHref}><Phone size={14} /> {phoneDisplay}</a>
        </div>
      </div>
      <header className="site-header">
        <div className="container nav-wrap">
          <Brand />
          <nav className={menuOpen ? 'nav-links nav-links--open' : 'nav-links'} aria-label="Primary navigation">
            <a href="#services" onClick={close}>Services</a>
            <a href="#why-us" onClick={close}>Why us</a>
            <a href="#reviews" onClick={close}>Reviews</a>
            <a href="#about" onClick={close}>Our story</a>
            <a href="#contact" onClick={close}>Contact</a>
            <button className="button button--primary nav-quote" onClick={() => { close(); onQuote(); }}>Get a free quote</button>
          </nav>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>
    </>
  );
}

function Hero({ onQuote }) {
  return (
    <main id="top">
      <section className="hero">
        <div
          className="hero-image"
          style={{ '--hero-image-url': `url("${import.meta.env.BASE_URL}images/midwest-cleaners-hero.png")` }}
          aria-hidden="true"
        />
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="hero-kicker"><Star size={14} fill="currentColor" /> Family owned. Locally trusted.</span>
            <h1>A cleaner home.<br /><em>A lighter day.</em></h1>
            <p>From the carpet under your feet to the air moving through your home, our local crew makes clean feel simple.</p>
            <div className="hero-actions">
              <button className="button button--cream" onClick={onQuote}>Get my free quote <ArrowRight size={18} /></button>
              <a className="button button--ghost" href={phoneHref}><Phone size={18} /> Call {phoneDisplay}</a>
            </div>
            <div className="hero-trust">
              <span><Check size={16} /> Serving since 1984</span>
              <span><Check size={16} /> Fully insured</span>
              <span><Check size={16} /> Residential &amp; commercial</span>
            </div>
          </div>
        </div>
        <a className="special-ribbon" href="#special">
          <span>This month’s special</span>
          <strong>Clean one room, get the second ½ off</strong>
          <ArrowRight size={18} />
        </a>
      </section>

      <section className="proof-strip" aria-label="Mid-West Cleaners highlights">
        <div className="container proof-grid">
          <div><strong>40+</strong><span>years serving local families</span></div>
          <div><strong>One team</strong><span>for home, business &amp; garments</span></div>
          <div><strong>5-star care</strong><span>praised by Marshall customers</span></div>
          <div><strong>Local owners</strong><span>Chad &amp; Brenda Krog</span></div>
        </div>
      </section>
    </main>
  );
}

function Services({ onQuote }) {
  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section-heading heading-split">
          <div>
            <span className="eyebrow">ONE CALL. A LOT MORE CLEAN.</span>
            <h2>What can we take off your list?</h2>
          </div>
          <p>Choose a service to start a quick estimate. Not sure what you need? Tell us what’s bothering you and we’ll point you in the right direction.</p>
        </div>
        <div className="services-grid">
          {services.map(({ icon: Icon, name, kicker, copy, prompt }, index) => (
            <article className="service-card" key={name}>
              <div className="service-top">
                <span className="service-number">0{index + 1}</span>
                <span className="service-icon"><Icon size={24} strokeWidth={1.8} /></span>
              </div>
              <span className="service-kicker">{kicker}</span>
              <h3>{name}</h3>
              <p>{copy}</p>
              <button className="text-link" onClick={() => onQuote(prompt)}>Get a quote <ArrowRight size={16} /></button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function BeforeAfter({ onQuote }) {
  const [position, setPosition] = useState(50);
  return (
    <section className="section results-section" id="why-us">
      <div className="container results-grid">
        <div className="results-copy">
          <span className="eyebrow eyebrow--light">A DIFFERENCE YOU CAN SEE</span>
          <h2>We clean the places that quietly collect life.</h2>
          <p>Dust in the ducts. Lint in the vent. Foot traffic through the family room. We bring the right equipment—and the care of a local team—to every job.</p>
          <ul className="check-list">
            <li><Check /> Clear expectations before we begin</li>
            <li><Check /> Care around your home, family and schedule</li>
            <li><Check /> Professional equipment for a deeper clean</li>
            <li><Check /> A final walkthrough before we leave</li>
          </ul>
          <button className="button button--cream" onClick={() => onQuote('Air duct cleaning')}>Ask about duct cleaning <ArrowRight size={17} /></button>
        </div>
        <div>
          <div className="comparison" style={{ '--position': `${position}%` }}>
            <img src={`${import.meta.env.BASE_URL}images/duct-before-after.png`} alt="Illustrative comparison of an air duct before and after cleaning" />
            <div className="comparison-shade" />
            <div className="compare-line"><span><ChevronLeft size={15} /><ChevronRight size={15} /></span></div>
            <span className="compare-label compare-label--before">Before</span>
            <span className="compare-label compare-label--after">After</span>
            <input aria-label="Move before and after comparison" type="range" min="8" max="92" value={position} onChange={(e) => setPosition(e.target.value)} />
          </div>
          <small className="image-note">Illustrative service preview</small>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="section process-section">
      <div className="container">
        <div className="section-heading section-heading--center">
          <span className="eyebrow">CLEAN, WITHOUT THE RUNAROUND</span>
          <h2>Three easy steps to a fresher space.</h2>
        </div>
        <div className="process-grid">
          <article><span>1</span><MessageSquareText /><h3>Tell us what needs attention</h3><p>Call or send a quick request with your space, service and timing.</p></article>
          <article><span>2</span><Clock3 /><h3>Pick a time that works</h3><p>We confirm the details, give you a clear plan and schedule your visit.</p></article>
          <article><span>3</span><Sparkles /><h3>Come back to clean</h3><p>Our crew does the work carefully and checks the result with you.</p></article>
        </div>
      </div>
    </section>
  );
}

function Special({ onQuote }) {
  return (
    <section className="section special-section" id="special">
      <div className="container special-card">
        <div className="special-seal"><span>MONTHLY</span><strong>SPECIAL</strong></div>
        <div className="special-copy">
          <span className="eyebrow">MORE CLEAN. MORE VALUE.</span>
          <h2>Clean one room.<br />Get the second room <em>½ price.</em></h2>
          <p>Give the busiest rooms in your home a fresh start. Second room must be equal size or smaller.</p>
          <div className="special-actions">
            <button className="button button--primary" onClick={() => onQuote('Carpet cleaning')}>Claim this offer <ArrowRight size={17} /></button>
            <a href={phoneHref} className="text-link"><Phone size={16} /> {phoneDisplay}</a>
          </div>
          <small>At regular price. Cannot be combined with other offers. Excludes furniture-moving fees. Limited-time offer.</small>
        </div>
        <div className="special-visual" aria-hidden="true">
          <div className="room-block room-block--one"><b>ROOM</b><strong>1</strong><span>regular price</span></div>
          <span className="plus">+</span>
          <div className="room-block room-block--two"><b>ROOM</b><strong>2</strong><span>half price</span></div>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const [active, setActive] = useState(0);
  const next = () => setActive((active + 1) % reviews.length);
  const previous = () => setActive((active - 1 + reviews.length) % reviews.length);
  const review = reviews[active];

  return (
    <section className="section reviews-section" id="reviews">
      <div className="container reviews-layout">
        <div className="reviews-intro">
          <span className="eyebrow">GOOD WORK TRAVELS BY WORD OF MOUTH</span>
          <h2>Neighbors notice the difference.</h2>
          <p>Customers return for the work—and recommend Mid-West Cleaners for the friendly, flexible service around it.</p>
          <div className="review-score"><strong>4.5</strong><span><i><Star /><Star /><Star /><Star /><Star /></i>21 Google reviews</span></div>
        </div>
        <article className="review-card">
          <span className="quote-mark">“</span>
          <div className="stars" aria-label="5 out of 5 stars"><Star /><Star /><Star /><Star /><Star /></div>
          <blockquote>{review.quote}</blockquote>
          <footer>
            <div><strong>{review.name}</strong><span>{review.service}</span></div>
            <div className="review-controls">
              <button onClick={previous} aria-label="Previous review"><ChevronLeft /></button>
              <span>{active + 1} / {reviews.length}</span>
              <button onClick={next} aria-label="Next review"><ChevronRight /></button>
            </div>
          </footer>
        </article>
      </div>
    </section>
  );
}

function Story({ onQuote }) {
  return (
    <section className="section story-section" id="about">
      <div className="container story-grid">
        <div className="story-visual">
          <div className="story-years"><strong>40+</strong><span>years of local know-how</span></div>
          <div className="story-card">
            <span className="owner-monogram">C<span>&amp;</span>B</span>
            <div><strong>Chad &amp; Brenda Krog</strong><span>Local owners · Marshall, Minnesota</span></div>
          </div>
          <div className="story-pattern" aria-hidden="true" />
        </div>
        <div className="story-copy">
          <span className="eyebrow">LARGE ENOUGH TO SERVE. SMALL ENOUGH TO CARE.</span>
          <h2>Built on work you’d recommend to a neighbor.</h2>
          <p>Mid-West Cleaners has served the Marshall area since 1984. Today, Chad and Brenda Krog continue the tradition with one simple idea: treat every home and business like it’s your own.</p>
          <p>That means honest answers, respect for your time, careful work and a team you’ll be glad to welcome back.</p>
          <div className="story-actions">
            <button className="button button--dark" onClick={onQuote}>Meet your cleaner <ArrowRight size={17} /></button>
            <a href="https://www.facebook.com/search/top?q=Midwest%20Cleaners%20Marshall%20MN" target="_blank" rel="noreferrer" className="social-link"><span className="facebook-glyph">f</span> Find us on Facebook</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section faq-section">
      <div className="container faq-layout">
        <div className="faq-intro">
          <span className="eyebrow">QUESTIONS, ANSWERED</span>
          <h2>What folks usually ask us.</h2>
          <p>Still wondering about something? Call and you’ll get a real answer from a local team.</p>
          <a href={phoneHref} className="text-link"><Phone size={16} /> Talk to us at {phoneDisplay}</a>
        </div>
        <div className="accordion">
          {faqs.map((item, index) => (
            <article className={open === index ? 'faq-item faq-item--open' : 'faq-item'} key={item.q}>
              <button onClick={() => setOpen(open === index ? -1 : index)} aria-expanded={open === index}>
                <span>{item.q}</span><ChevronDown />
              </button>
              <div className="faq-answer"><p>{item.a}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact({ onQuote }) {
  return (
    <section className="contact-section" id="contact">
      <div className="container contact-card">
        <div>
          <span className="eyebrow eyebrow--light">READY WHEN YOU ARE</span>
          <h2>Let’s make clean the easy part.</h2>
          <p>Tell us what needs attention and we’ll help you figure out the right next step.</p>
          <div className="contact-actions">
            <button className="button button--cream" onClick={onQuote}>Get a free quote <ArrowRight size={17} /></button>
            <a className="button button--ghost" href={phoneHref}><Phone size={17} /> {phoneDisplay}</a>
          </div>
        </div>
        <div className="contact-details">
          <a href="https://maps.google.com/?q=218+Carrow+Circle+Marshall+MN+56258" target="_blank" rel="noreferrer"><MapPin /><span><small>Find us</small><strong>218 Carrow Circle<br />Marshall, MN 56258</strong></span></a>
          <a href={phoneHref}><Phone /><span><small>Call for service</small><strong>{phoneDisplay}</strong></span></a>
          <div><Clock3 /><span><small>Appointments</small><strong>Call for current availability</strong></span></div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Brand light />
          <p>Your one-stop cleaning team for home, business and garments in Marshall, Minnesota.</p>
        </div>
        <div><strong>Services</strong><a href="#services">Carpet cleaning</a><a href="#services">Air ducts</a><a href="#services">Dryer vents</a><a href="#services">Janitorial</a></div>
        <div><strong>Company</strong><a href="#about">Our story</a><a href="#reviews">Reviews</a><a href="#special">Specials</a><a href="#contact">Contact</a></div>
        <div><strong>Get in touch</strong><a href={phoneHref}>{phoneDisplay}</a><span>218 Carrow Circle</span><span>Marshall, MN 56258</span></div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Mid-West Cleaners, Inc. Concept site.</span>
        <span>Sample website crafted by <a href="https://midvora.com" target="_blank" rel="noreferrer">Midvora.com</a></span>
      </div>
    </footer>
  );
}

function App() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [service, setService] = useState('');
  const showQuote = (selected = '') => { setService(selected); setQuoteOpen(true); };

  return (
    <>
      <Header onQuote={() => showQuote()} />
      <Hero onQuote={() => showQuote()} />
      <Services onQuote={showQuote} />
      <BeforeAfter onQuote={showQuote} />
      <Process />
      <Special onQuote={showQuote} />
      <Reviews />
      <Story onQuote={() => showQuote()} />
      <FAQ />
      <Contact onQuote={() => showQuote()} />
      <Footer />
      <a className="mobile-call" href={phoneHref}><Phone size={18} /> Call now</a>
      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} initialService={service} />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
