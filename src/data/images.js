/**
 * Imagery from live-arch.com (LA Group's site), stored in public/images/. These are visual
 * placeholders for LAAD's design concepts — swap in LAAD's original renders when available.
 * Only the Sustainable City concept is still a placeholder — no image of it exists on the site.
 */
const local = (path) => `/images/${path}.webp`

export const IMG = {
  hero: local('hero/hero-villa'),
  about: local('about/villa-facade'),
  vision: local('about/vision-villa'),
  aboutDetail: local('about/private-interior'),
  philosophy: local('about/majlis-interior'),
  spa: local('about/spa-interior'),

  // LAAD architecture & interiors
  villa: local('portfolio/contemporary-villa'),
  waterfront: local('portfolio/waterfront-residence'),
  tower: local('portfolio/commercial-tower'),
  sketch: local('portfolio/architecture-sketch'),
  interior: local('about/private-interior'),
  majlis: local('about/majlis-interior'),

  // Concept imagery (placeholders until LAAD's own concept renders are ready)
  glassVilla: local('concepts/glass-villa'),
  skylinePool: local('concepts/skyline-pool'),
  villaTerrace: local('concepts/villa-majlis-terrace'),
  livingOak: local('concepts/living-oak'),
  homeSpa: local('concepts/home-spa'),
  spaLoungers: local('concepts/spa-loungers'),
  spaSuite: local('concepts/spa-suite'),
  acousticCinema: local('concepts/acoustic-cinema'),
  cinemaLounge: local('concepts/cinema-lounge'),
  cinemaSeating: local('concepts/cinema-seating'),
  auditoriumRender: local('concepts/auditorium-render'),
  auditoriumSketch: local('concepts/auditorium-sketch'),
  // Hand sketch supplied for the site (it also appears on io-spark.ai): confirm the right to use it before launch.
  handSketch: local('sketch/lounge-hand-sketch'),

  // LA Group amenity renders (used for the group-company panels)
  auditorium: local('portfolio/luxury-auditorium'),
  homeTheater: local('portfolio/home-theater'),
  acoustics: local('portfolio/acoustic-install'),
}
