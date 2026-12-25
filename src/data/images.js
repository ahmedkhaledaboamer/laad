/**
 * Site imagery, stored in public/images/. Sources are listed in IMAGE-SOURCES.md.
 * The photos illustrate design directions: swap in Apex Aora's own work when it is available.
 */
const local = (path) => `/images/${path}.webp`

export const IMG = {
  hero: local('hero/hero-villa'),
  about: local('about/villa-facade'),
  vision: local('about/vision-villa'),
  aboutDetail: local('about/private-interior'),
  philosophy: local('about/majlis-interior'),

  // Apex Aora architecture & interiors
  villa: local('portfolio/contemporary-villa'),
  waterfront: local('portfolio/waterfront-residence'),
  tower: local('portfolio/commercial-tower'),
  sketch: local('portfolio/architecture-sketch'),
  interior: local('about/private-interior'),
  majlis: local('about/majlis-interior'),

  // Concept imagery (stock photos until Apex Aora has its own)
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
  livingWarm: local('concepts/living-warm'),
  city: local('concepts/garden-city'),
  // The drawing of the living room, so it lines up with livingOak.
  handSketch: local('sketch/living-sketch'),

  // Cinema, auditorium and acoustics renders
  auditorium: local('portfolio/luxury-auditorium'),
  homeTheater: local('portfolio/home-theater'),
}
