import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  Clock3,
  Facebook,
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
// Service photos from Unsplash (free under the Unsplash License):
// TV unit: Studio Archifiction · Pooja unit: Ashish R. Mishra · Exterior: Ярослав Алексеенко
// Vinyl flooring: Clay Banks · Wood flooring: Francesca Tosolini · Civil: Etienne Girardet
import tvUnitImage from "@/assets/service-tv-unit.jpg";
import poojaUnitImage from "@/assets/service-pooja-unit.jpg";
import exteriorImage from "@/assets/service-exterior.jpg";
import vinylFlooringImage from "@/assets/service-vinyl-flooring.jpg";
import woodFlooringImage from "@/assets/service-wood-flooring.jpg";
import civilImage from "@/assets/service-civil.jpg";
import grassFlooringImage from "@/assets/service-grass-flooring.jpg";
import wallpaperImage from "@/assets/service-wallpaper.jpg";
import blindsImage from "@/assets/service-blinds.jpg";
import tealCurtains from "@/assets/recent-work/teal-curtains.jpg";
import teddyBearCurtains from "@/assets/recent-work/teddy-bear-curtains.jpg";
import greenBlind from "@/assets/recent-work/green-blind.jpg";
import pinkCurtains from "@/assets/recent-work/pink-curtains.jpg";
import { ServiceGallery } from "@/components/service-gallery";
import { FloatingActions, SocialButtons, facebookUrl, instagramUrl } from "@/components/social-buttons";
import { serviceGalleries, serviceVideos } from "@/lib/service-galleries";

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

// Each tile shows either a crop of the services sheet (`position`) or its own photo (`image`),
// and opens the photo gallery stored under `gallery` in serviceGalleries.
type Service = { name: string; number: string; gallery: string; position?: string; image?: string };

const services: Service[] = [
  { name: "Modular Kitchens", number: "01", gallery: "kitchen", position: "sheet-1" },
  { name: "Curtains & Blinds", number: "02", gallery: "curtains", position: "sheet-2" },
  { name: "Sofas & Upholstery", number: "03", gallery: "sofas", position: "sheet-3" },
  { name: "Wardrobes", number: "04", gallery: "wardrobes", position: "sheet-4" },
  { name: "False Ceiling & Lighting", number: "05", gallery: "ceiling", position: "sheet-5" },
  { name: "Complete Home Interiors", number: "06", gallery: "interiors", position: "sheet-6" },
  { name: "TV Units", number: "07", gallery: "tv", image: tvUnitImage },
  { name: "Pooja Units", number: "08", gallery: "pooja", image: poojaUnitImage },
  { name: "Exterior", number: "09", gallery: "exterior", image: exteriorImage },
  { name: "Vinyl Flooring", number: "10", gallery: "vinyl", image: vinylFlooringImage },
  { name: "Wood Flooring", number: "11", gallery: "wood", image: woodFlooringImage },
  { name: "Civil Works", number: "12", gallery: "civil", image: civilImage },
  { name: "Grass Flooring", number: "13", gallery: "grass", image: grassFlooringImage },
  { name: "Wallpapers", number: "14", gallery: "wallpaper", image: wallpaperImage },
  { name: "Blinds", number: "15", gallery: "blinds", image: blindsImage },
];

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

// Photos of our own completed jobs, not linked to a particular review.
const recentWork = [
  { image: tealCurtains, name: "Teal pleated curtains" },
  { image: teddyBearCurtains, name: "Children's room curtains" },
  { image: greenBlind, name: "Green woven blind" },
  { image: pinkCurtains, name: "Pink satin curtains" },
];

const starOnlyReviews = ["Palaniswami", "Shiv", "Sriram Rajagopalan", "M.J.T Pandi", "Craig Moreyra", "Ganga Raja"];

// Photos placed in src/assets/reviews/<customer-name>/ appear on that customer's review.
const reviewPhotos = Object.entries(
  import.meta.glob<string>("../assets/reviews/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}", {
    eager: true,
    query: "?url",
    import: "default",
  }),
);

function ReviewPhotos({ name }: { name: string }) {
  const folder = `/reviews/${name.toLowerCase().replaceAll(" ", "-")}/`;
  const photos = reviewPhotos.filter(([path]) => path.includes(folder));
  if (photos.length === 0) return null;
  return (
    <div className="review-photos">
      {photos.map(([path, url], index) => (
        <a key={path} href={url} target="_blank" rel="noreferrer">
          <img src={url} alt={`${name}'s project, photo ${index + 1}`} loading="lazy" />
        </a>
      ))}
    </div>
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
  const [enquiryUrl, setEnquiryUrl] = useState<string | null>(null);
  const [openService, setOpenService] = useState<Service | null>(null);

  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const url = buildEnquiryUrl(new FormData(event.currentTarget));
    window.open(url, "_blank", "noopener");
    // The success panel repeats the link in case the browser blocked the new tab.
    setEnquiryUrl(url);
  };

  return (
    <main id="top" className="min-h-screen overflow-x-hidden bg-background text-foreground">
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
          <img src={aboutImage} alt="JP furnishing consultation table and curtain collection" width={1024} height={1024} loading="lazy" />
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
              <button
                type="button"
                className="service-tile"
                key={service.name}
                onClick={() => setOpenService(service)}
                aria-label={`View ${service.name} gallery`}
              >
                {service.position ? (
                  <div className={`sheet-crop ${service.position}`}>
                    <img src={servicesSheet} alt="" width={1920} height={1280} loading="lazy" />
                  </div>
                ) : (
                  <div className="sheet-crop">
                    <img className="service-photo" src={service.image} alt="" width={900} height={980} loading="lazy" />
                  </div>
                )}
                <span className="service-number">{service.number}</span>
                <span className="service-name">{service.name}</span>
                <span className="service-arrow"><ArrowRight size={18} /></span>
              </button>
            ))}
          </div>
        </div>
        <ServiceGallery
          title={openService?.name ?? null}
          photos={openService ? (serviceGalleries[openService.gallery] ?? []) : []}
          video={openService ? serviceVideos[openService.gallery] : undefined}
          onClose={() => setOpenService(null)}
        />
      </section>

      <section id="materials" className="section site-shell">
        <div className="materials-grid">
          <div className="materials-photo">
            <img src={materialsImage} alt="Wall of curtain fabrics and blind samples in a range of textures" width={1536} height={1024} loading="lazy" />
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
                  <img src={portfolioSheet} alt={item.name} width={1920} height={1280} loading="lazy" />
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
          <div className="recent-work">
            <h3>Recent work</h3>
            <div className="recent-work-grid">
              {recentWork.map((item) => (
                <figure key={item.name}>
                  <a href={item.image} target="_blank" rel="noreferrer">
                    <img src={item.image} alt={item.name} loading="lazy" />
                  </a>
                  <figcaption>{item.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className="reviews-grid">
            {reviews.map((review) => (
              <article className="review-card" key={review.name}>
                <Stars count={review.stars ?? 5} />
                {"quote" in review ? <blockquote>“{review.quote}”</blockquote> : <p className="review-summary">{review.summary}</p>}
                {review.reply && <p className="review-reply"><strong>Our reply</strong> {review.reply}</p>}
                <ReviewPhotos name={review.name} />
                <footer>
                  <span className="review-avatar" aria-hidden="true">{review.name[0]}</span>
                  <div>
                    <strong>{review.name}</strong>
                    <span>{review.project}</span>
                  </div>
                </footer>
              </article>
            ))}
          </div>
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
