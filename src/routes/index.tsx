import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Clock3,
  Facebook,
  Images,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Star,
  X,
} from "lucide-react";
import { FormEvent, useState } from "react";
import logoImage from "@/assets/jp-logo.svg";
import reviewQr from "@/assets/google-review-qr.svg";
import heroImage from "@/assets/jp-hero-showroom.jpg";
import aboutImage from "@/assets/jp-studio-about.jpg";
import servicesSheet from "@/assets/jp-services-sheet.jpg";
import materialsImage from "@/assets/jp-materials.jpg";
import portfolioSheet from "@/assets/jp-portfolio-sheet.jpg";
import { PhotoLightbox } from "@/components/photo-lightbox";
import { ReviewCarousel } from "@/components/review-carousel";
import { FloatingActions, SocialButtons, facebookUrl, instagramUrl } from "@/components/social-buttons";
import { serviceSlug, services } from "@/lib/services";
import { useScrollReveal } from "@/lib/use-scroll-reveal";
import { useSmoothAnchors } from "@/lib/use-smooth-anchors";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "JP Interior & Furnishing | Modular Interiors in Mogappair" },
      {
        name: "description",
        content:
          "Visit JP Interior & Furnishing in Mogappair East for modular kitchens, curtains, sofas, wardrobes and complete home interiors.",
      },
      { property: "og:title", content: "JP Interior & Furnishing — Curated Interiors. Crafted Comfort." },
      {
        property: "og:description",
        content: "Explore a contemporary furnishing showroom for thoughtful, beautifully crafted Chennai homes.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

const swatches = [
  { name: "Cotton Linen", className: "swatch-linen" },
  { name: "Soft Bouclé", className: "swatch-boucle" },
  { name: "Forest Velvet", className: "swatch-velvet" },
  { name: "Natural Weave", className: "swatch-weave" },
  { name: "Clay Canvas", className: "swatch-clay" },
  { name: "Graphite Twill", className: "swatch-twill" },
];

const portfolio = [
  { name: "Open-plan kitchen", position: "sheet-1", size: "portfolio-wide" },
  { name: "Serene bedroom", position: "sheet-2", size: "portfolio-tall" },
  { name: "Teal living room", position: "sheet-3", size: "portfolio-standard" },
  { name: "Dining room", position: "sheet-4", size: "portfolio-standard" },
  { name: "Curtain detail", position: "sheet-5", size: "portfolio-tall" },
  { name: "Modular storage", position: "sheet-6", size: "portfolio-wide" },
];

// All 18 reviews on the Google listing (read 26 Dec 2026): 12 written, 6 with a star rating only.
// `quote` holds the customer's exact words;
// `summary` is our short description of a review and must not be shown in quotation marks.
const googleReviewsUrl = "https://share.google/kFjkR0bQFSk9bYMTz";

// Opens the "write a review" box for the shop; src/assets/google-review-qr.svg encodes this same link.
const writeReviewUrl = "https://search.google.com/local/writereview?placeid=ChIJrZnrGRNlUjoRtsHKkDsmBZk";

type Review = { name: string; project: string; stars?: number; reply?: string } & ({ quote: string } | { summary: string });

const reviews: Review[] = [
  {
    summary: "Delighted with their new curtains, and praised a professional, responsive team from first enquiry to installation.",
    name: "Paramanand Upadhyay",
    project: "Curtains",
  },
  {
    quote: "Good work. On time and provided best curtains and blinds.",
    name: "Vivek NS",
    project: "Curtains & blinds",
  },
  {
    summary: "Found us friendly and patient, with helpful ideas, a design tailored to their taste, and regular progress updates.",
    name: "Prashanth Dabir",
    project: "Wallpaper & curtains",
  },
  {
    summary: "Noted our dedication: the job was finished within a day, neatly, and just as we had promised.",
    name: "Hema Sankar",
    project: "Flooring",
  },
  {
    summary: "Said both the service and the look met their expectations, at a price they found affordable.",
    name: "Vishal Vaibhav",
    project: "Home interiors",
  },
  {
    summary: "Rated the workmanship highly and felt the result suited what they had asked for.",
    name: "Arun Kumar",
    project: "Home interiors",
  },
  {
    summary: "Liked the range of wallpapers and was satisfied with how neatly the job was done.",
    name: "Prabhavathy Mohanasundaram",
    project: "Wallpaper",
  },
  {
    summary: "Satisfied with the standard of our work.",
    name: "Thirumurthye",
    project: "Home interiors",
  },
  {
    summary: "Enjoyed browsing our products and collections.",
    name: "R Prabu",
    project: "Showroom visit",
  },
  {
    summary: "Impressed by our pillows and their premium feel.",
    name: "Sathish M",
    project: "Pillows",
  },
  {
    summary: "Left a short, very positive comment.",
    name: "Bharath Kumar",
    project: "Google review",
  },
  {
    summary: "Was unhappy with the wood quality, reporting swelling and a peeling surface layer.",
    name: "George Michael",
    project: "Google review",
    stars: 1,
    reply: "We believe this review was posted to our store by mistake and have asked for it to be removed.",
  },
];

const starOnlyReviews = ["Palaniswami", "Shiv", "Sriram Rajagopalan", "M.J.T Pandi", "Craig Moreyra", "Ganga Raja"];

// Customers' photos: src/assets/reviews/<customer-name>/NN.jpg with a square NN-thumb.jpg beside each.
const reviewImages = import.meta.glob<string>("../assets/reviews/*/*.jpg", {
  eager: true,
  query: "?url",
  import: "default",
});

function getReviewPhotos(name: string) {
  const folder = `../assets/reviews/${name.toLowerCase().replaceAll(" ", "-")}/`;
  return Object.keys(reviewImages)
    .filter((path) => path.startsWith(folder) && !path.endsWith("-thumb.jpg"))
    .sort()
    .map((path, index) => ({
      full: reviewImages[path]!,
      thumb: reviewImages[path.replace(".jpg", "-thumb.jpg")] ?? reviewImages[path]!,
      alt: `${name}'s project, photo ${index + 1}`,
    }));
}

// The front shows the review; tapping it flips the card to the customer's photos, if there are any.
// `copy` marks the repeat used for looping: it can be tapped, but keyboards and screen readers skip it.
function ReviewCard({ review, copy = false }: { review: Review; copy?: boolean }) {
  const [flipped, setFlipped] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const photos = getReviewPhotos(review.name);
  const tabIndex = copy ? -1 : undefined;
  const photoCount = `${photos.length} ${photos.length === 1 ? "photo" : "photos"}`;

  return (
    <article className={`review-card${copy ? " review-copy" : ""}${flipped ? " is-flipped" : ""}`} aria-hidden={copy || undefined}>
      <div className="review-card-inner">
        <div className="review-face" inert={flipped}>
          <Stars count={review.stars ?? 5} />
          {"quote" in review ? <blockquote>“{review.quote}”</blockquote> : <p className="review-summary">{review.summary}</p>}
          {review.reply && <p className="review-reply"><strong>Our reply</strong> {review.reply}</p>}
          {photos.length > 0 && (
            <button type="button" className="review-flip" tabIndex={tabIndex} onClick={() => setFlipped(true)} aria-label={`See ${photoCount} from ${review.name}`}>
              <Images size={17} aria-hidden="true" /> Tap to see {photoCount}
            </button>
          )}
          <footer>
            <span className="review-avatar" aria-hidden="true">{review.name[0]}</span>
            <div>
              <strong>{review.name}</strong>
              <span>{review.project}</span>
            </div>
          </footer>
        </div>
        {photos.length > 0 && (
          <div className="review-face review-back" inert={!flipped}>
            <div className="review-back-bar">
              <strong>{review.name}</strong>
              <button type="button" tabIndex={tabIndex} onClick={() => setFlipped(false)}><ArrowLeft size={15} aria-hidden="true" /> Review</button>
            </div>
            <div className={`review-photos${photos.length === 1 ? " few" : ""}`}>
              {photos.map((photo, index) => (
                <button type="button" key={photo.full} tabIndex={tabIndex} onClick={() => setActive(index)} aria-label={`View larger: ${photo.alt}`}>
                  <img src={photo.thumb} alt="" width={520} height={520} loading="lazy" decoding="async" />
                </button>
              ))}
            </div>
            <PhotoLightbox photos={photos} active={active} onChange={setActive} />
          </div>
        )}
      </div>
    </article>
  );
}

function Stars({ count }: { count: number }) {
  return (
    <div className="stars" role="img" aria-label={`${count} out of 5 stars`}>
      {"★".repeat(count)}{"☆".repeat(5 - count)}
    </div>
  );
}

// The form has no server: it opens WhatsApp with the enquiry typed in, and the customer presses send.
function buildEnquiryUrl(form: FormData) {
  const field = (name: string) => String(form.get(name) ?? "").trim();
  const message = [
    "Hello JP Interior & Furnishing, I have an enquiry.",
    "",
    `Name: ${field("name")}`,
    `Phone: ${field("phone")}`,
    `Email: ${field("email")}`,
    `Message: ${field("message")}`,
  ].join("\n");
  return `https://wa.me/919090946000?text=${encodeURIComponent(message)}`;
}

function Logo() {
  return (
    <a href="#top" className="brand-mark" aria-label="JP Interior & Furnishing home">
      <img className="brand-logo" src={logoImage} alt="" width={408} height={210} />
    </a>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  useScrollReveal();
  const onAnchorClick = useSmoothAnchors();
  const [enquiryUrl, setEnquiryUrl] = useState<string | null>(null);

  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const url = buildEnquiryUrl(new FormData(event.currentTarget));
    window.open(url, "_blank", "noopener");
    // The success panel repeats the link in case the browser blocked the new tab.
    setEnquiryUrl(url);
  };

  return (
    <main id="top" className="min-h-screen overflow-x-hidden bg-background text-foreground" onClick={onAnchorClick}>
      <header className="site-header">
        <div className="site-shell flex h-full items-center justify-between">
          <Logo />
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
            <a href="#about" className="nav-link">About</a>
            <a href="#services" className="nav-link">Services</a>
            <a href="#materials" className="nav-link">Materials</a>
            <a href="#portfolio" className="nav-link">Portfolio</a>
            <a href="#visit" className="nav-link">Visit</a>
          </nav>
          <a href="#contact" className="button-primary hidden lg:inline-flex">
            Book consultation <ArrowRight size={17} aria-hidden="true" />
          </a>
          <button
            className="icon-button lg:hidden"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {menuOpen && (
          <nav className="mobile-menu" aria-label="Mobile navigation">
            {[
              ["About", "#about"], ["Services", "#services"], ["Materials", "#materials"],
              ["Portfolio", "#portfolio"], ["Visit", "#visit"], ["Book consultation", "#contact"],
            ].map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
          </nav>
        )}
      </header>

      <section className="hero-grid" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">Mogappair East · Chennai</p>
          <h1 id="hero-title">JP Interior<br />& Furnishing</h1>
          <p className="hero-tagline">Curated Interiors.<br />Crafted Comfort.</p>
          <p className="hero-description">
            Thoughtful modular spaces, tactile furnishings, and everything you need to make home feel entirely yours.
          </p>
          <div className="hero-actions">
            <a href="#services" className="button-primary">
              Explore our showroom <ArrowDown size={17} aria-hidden="true" />
            </a>
            <SocialButtons />
            <a className="review-qr" href={writeReviewUrl} target="_blank" rel="noreferrer" aria-label="Write a review on Google">
              <img src={reviewQr} alt="QR code to review JP Interior & Furnishing on Google" width={330} height={330} />
              <span>Review us</span>
            </a>
          </div>
        </div>
        <div className="hero-image-wrap">
          <img src={heroImage} alt="Contemporary showroom lounge with a deep teal sofa and curtain wall" width={1536} height={1024} fetchPriority="high" />
        </div>
      </section>

      <section className="trust-bar" aria-label="Why customers trust us">
        <div className="site-shell trust-grid">
          <div><Star size={16} fill="currentColor" /><strong>4.8</strong><span>Rated</span></div>
          <div><strong>18+</strong><span>Happy clients</span></div>
          <div><strong>Modular</strong><span>Home experts</span></div>
          <div><strong>Open daily</strong><span>Till 10 PM</span></div>
        </div>
      </section>

      <section id="about" className="section site-shell about-grid">
        <div className="section-copy">
          <p className="eyebrow">A neighbourhood design destination</p>
          <h2>Ideas for every<br />corner of home.</h2>
          <p className="lead-copy">
            Our Mogappair East showroom brings modular design and soft furnishings together, so every finish can be seen, touched, and paired in one place.
          </p>
          <p>
            From the first fabric swatch to final installation, we help you make confident choices that suit your space, your routines, and your style.
          </p>
          <a href="#visit" className="text-link">Plan your visit <ArrowRight size={17} /></a>
        </div>
        <figure className="about-image">
          <img src={aboutImage} alt="JP furnishing consultation table and curtain collection" width={1024} height={1024} loading="lazy" decoding="async" />
          <figcaption>Explore fabrics, finishes, and thoughtful combinations with our team.</figcaption>
        </figure>
      </section>

      <section id="services" className="section bg-sand">
        <div className="site-shell">
          <div className="section-heading-row">
            <div><p className="eyebrow">Shop our services</p><h2>Made for the way<br />you live.</h2></div>
            <p>One studio, every layer of your home—from fitted essentials to the finishing touch.</p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <Link
                to="/services/$service"
                params={{ service: serviceSlug(service) }}
                className="service-tile"
                key={service.name}
                aria-label={`View ${service.name} photos`}
              >
                {service.position ? (
                  <div className={`sheet-crop ${service.position}`}>
                    <img src={servicesSheet} alt="" width={1920} height={1280} loading="lazy" decoding="async" />
                  </div>
                ) : (
                  <div className="sheet-crop">
                    <img className="service-photo" src={service.image} alt="" width={900} height={980} loading="lazy" decoding="async" />
                  </div>
                )}
                <span className="service-number">{service.number}</span>
                <span className="service-name">{service.name}</span>
                <span className="service-arrow"><ArrowRight size={18} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="materials" className="section site-shell">
        <div className="materials-grid">
          <div className="materials-photo">
            <img src={materialsImage} alt="Wall of curtain fabrics and blind samples in a range of textures" width={1536} height={1024} loading="lazy" decoding="async" />
            <span className="image-label">The material library</span>
          </div>
          <div className="section-copy materials-copy">
            <p className="eyebrow">Touch. Compare. Compose.</p>
            <h2>A world of<br />materials.</h2>
            <p className="lead-copy">Discover textures in person. Our curated library lets you see how colour, weave, and light work together before you decide.</p>
            <div className="swatch-grid">
              {swatches.map((swatch) => (
                <div className="swatch-item" key={swatch.name}>
                  <span className={`swatch ${swatch.className}`} />
                  <span>{swatch.name}</span>
                </div>
              ))}
            </div>
            <a href="#contact" className="text-link">Book a material consultation <ArrowRight size={17} /></a>
          </div>
        </div>
      </section>

      <section id="portfolio" className="section bg-teal">
        <div className="site-shell">
          <div className="section-heading-row inverse">
            <div><p className="eyebrow">Selected spaces</p><h2>Designed to feel<br />like you.</h2></div>
            <p>A glimpse of the rooms, finishes, and details we bring together.</p>
          </div>
          <div className="portfolio-grid">
            {portfolio.map((item) => (
              <figure className={`portfolio-item ${item.size}`} key={item.name}>
                <div className={`sheet-crop ${item.position}`}>
                  <img src={portfolioSheet} alt={item.name} width={1920} height={1280} loading="lazy" decoding="async" />
                </div>
                <figcaption>{item.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="site-shell">
          <div className="section-heading-row compact">
            <div><p className="eyebrow">Our design process</p><h2>From conversation<br />to completion.</h2></div>
          </div>
          <ol className="process-grid">
            {[
              ["01", "Consultation", "We listen, measure, and understand how you want to live."],
              ["02", "Material Selection", "Explore fabrics, finishes, colours, and practical details."],
              ["03", "Design & Planning", "We refine the layout, details, and clear project scope."],
              ["04", "Installation", "Our team brings every element together with care."],
            ].map(([number, title, copy]) => (
              <li key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-sand testimonials-section">
        <div className="site-shell">
          <div className="reviews-intro">
            <p className="eyebrow">Client stories</p>
            <div className="rating-lockup"><strong>4.8</strong><span><span className="stars">★★★★★</span><small>Based on 18 Google reviews</small></span></div>
          </div>
          <ReviewCarousel copy={reviews.map((review) => <ReviewCard key={`${review.name}-copy`} review={review} copy />)}>
            {reviews.map((review) => <ReviewCard key={review.name} review={review} />)}
          </ReviewCarousel>
          <ul className="star-reviews" aria-label="Customers who left a star rating">
            {starOnlyReviews.map((name) => (
              <li key={name}>
                <span className="review-avatar" aria-hidden="true">{name[0]}</span>
                <div><strong>{name}</strong><Stars count={5} /></div>
              </li>
            ))}
          </ul>
          <div className="reviews-more">
            <p>Reviews without quotation marks are our short summaries of what customers wrote on Google.</p>
            <a className="button-outline" href={googleReviewsUrl} target="_blank" rel="noreferrer">
              Read all reviews on Google <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section id="visit" className="section visit-section">
        <div className="site-shell">
          <div className="section-heading-row">
            <div><p className="eyebrow">Visit our showroom</p><h2>See it. Feel it.<br />Make it yours.</h2></div>
            <p>Walk in or book ahead for a dedicated consultation with our interiors team.</p>
          </div>
          <div className="visit-grid">
            <div className="map-wrap">
              <iframe
                title="JP Interior & Furnishing showroom location"
                src="https://www.google.com/maps?q=JP+Interior+%26+Furnishing,+1%2F686+Valayapathi+Salai,+Mogappair+East,+Chennai+600037&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="visit-details">
              <div className="detail-row"><MapPin size={21} /><div><strong>Find us</strong><p>1/686, Valayapathi Salai, Block 2, J J Nagar, Mogappair East, Chennai, Tamil Nadu 600037<br />Next to Saral Residency</p></div></div>
              <div className="detail-row"><Phone size={21} /><div><strong>Call</strong><a href="tel:+919090946000">090909 46000</a></div></div>
              <div className="detail-row"><Clock3 size={21} /><div><strong>Opening hours</strong><p>Open daily · Closes 10 PM</p></div></div>
              <div className="contact-actions">
                <a className="button-primary" href="tel:+919090946000"><Phone size={17} /> Call now</a>
                <a className="button-outline" href="https://wa.me/919090946000" target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp</a>
              </div>
            </div>
          </div>

          <div id="contact" className="contact-panel">
            <div><p className="eyebrow">Start a conversation</p><h3>Tell us about your space.</h3><p>Share a few details and send them to us on WhatsApp. Our team will get in touch to plan the next step.</p></div>
            {enquiryUrl ? (
              <div className="form-success" role="status"><span>One last step</span><strong>Press send in WhatsApp to reach us.</strong><a className="text-link" href={enquiryUrl} target="_blank" rel="noreferrer">WhatsApp didn’t open? Tap here <ArrowRight size={17} /></a><button type="button" className="text-link" onClick={() => setEnquiryUrl(null)}>Send another enquiry</button></div>
            ) : (
              <form className="contact-form" onSubmit={submitForm}>
                <label><span>Name</span><input name="name" type="text" placeholder="Your name" required /></label>
                <label><span>Phone</span><input name="phone" type="tel" placeholder="Your phone number" required /></label>
                <label><span>Email</span><input name="email" type="email" placeholder="you@example.com" required /></label>
                <label className="full-field"><span>Message</span><textarea name="message" rows={3} placeholder="What would you like to create?" required /></label>
                <button className="button-primary form-button" type="submit">Send on WhatsApp <ArrowRight size={17} /></button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-shell footer-main">
          <div><Logo /><p>Curated interiors and crafted comfort for contemporary Chennai homes.</p></div>
          <nav aria-label="Footer navigation"><a href="#about">About</a><a href="#services">Services</a><a href="#portfolio">Portfolio</a><a href="#visit">Visit us</a></nav>
          <div className="footer-contact"><a href="tel:+919090946000">090909 46000</a><a href="https://wa.me/919090946000">WhatsApp</a><div className="footer-social"><a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={19} /></a><a href={facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={19} /></a></div></div>
        </div>
        <div className="site-shell footer-bottom"><span>© 2026 JP Interior & Furnishing</span><address>1/686, Valayapathi Salai, Block 2, J J Nagar, Mogappair East, Chennai, Tamil Nadu 600037<br />Next to Saral Residency</address></div>
      </footer>
      <FloatingActions />
    </main>
  );
}
