import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import logoImage from "@/assets/jp-logo.svg";
import { ServiceGallery } from "@/components/service-gallery";
import { FloatingActions } from "@/components/social-buttons";
import { serviceGalleries, serviceVideos } from "@/lib/service-galleries";
import { findService } from "@/lib/services";
import { useScrollReveal } from "@/lib/use-scroll-reveal";

export const Route = createFileRoute("/services/$service")({
  loader: ({ params }) => {
    const service = findService(params.service);
    if (!service) throw notFound();
    return { name: service.name, gallery: service.gallery };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return {};
    const title = `${loaderData.name} | JP Interior & Furnishing`;
    const description = `See ${loaderData.name.toLowerCase()} ideas from JP Interior & Furnishing, Mogappair East, Chennai.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
      links: [{ rel: "canonical", href: `/services/${params.service}` }],
    };
  },
  component: ServicePage,
});

function ServicePage() {
  const { name, gallery } = Route.useLoaderData();
  const photos = serviceGalleries[gallery] ?? [];
  useScrollReveal();

  return (
    <main className="service-page min-h-screen bg-background text-foreground">
      <header className="site-header">
        <div className="site-shell flex h-full items-center justify-between">
          <Link to="/" className="brand-mark" aria-label="JP Interior & Furnishing home">
            <img className="brand-logo" src={logoImage} alt="" width={408} height={210} />
          </Link>
          <Link to="/" hash="services" className="nav-link service-back">
            <ArrowLeft size={17} aria-hidden="true" /> All services
          </Link>
        </div>
      </header>
      <div className="site-shell service-page-body">
        <div className="gallery-header">
          <div>
            <p className="eyebrow">Gallery · {photos.length} photos</p>
            <h1 className="gallery-title">{name}</h1>
          </div>
          <Link to="/" hash="contact" className="button-primary gallery-enquire">
            Enquire about this <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <ServiceGallery key={gallery} photos={photos} video={serviceVideos[gallery]} />
      </div>
      <FloatingActions />
    </main>
  );
}
