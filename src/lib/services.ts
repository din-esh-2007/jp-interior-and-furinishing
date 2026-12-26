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

// Each tile shows either a crop of the services sheet (`position`) or its own photo (`image`),
// and links to its own page, /services/<slug>, with the photos stored under `gallery` in serviceGalleries.
export type Service = { name: string; number: string; gallery: string; position?: string; image?: string };

export const services: Service[] = [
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

// "Curtains & Blinds" -> "curtains-blinds"
export const serviceSlug = (service: Service) =>
  service.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export const findService = (slug: string) => services.find((service) => serviceSlug(service) === slug);
