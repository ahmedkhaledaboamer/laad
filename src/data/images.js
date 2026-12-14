/**
 * Photos taken from live-arch.com (LA Group's own site) and stored in public/images/.
 * Only the Sustainable City concept is still a placeholder — no image of it exists on the site.
 */
const local = (path) => `/images/${path}.jpg`

export const IMG = {
  hero: local('hero/hero-villa'),
  about: local('about/villa-facade'),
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
  city: 'https://cdn.magicpatterns.com/patterns/generated-images/215a091b-ad78-4846-b459-43709027a4e6.jpg',

  // Group (Live Arch) projects
  auditorium: local('portfolio/luxury-auditorium'),
  homeTheater: local('portfolio/home-theater'),
  acoustics: local('portfolio/acoustic-install'),
  adnoc: local('portfolio/adnoc-auditorium'),
  emiratesHills: local('portfolio/emirates-hills-cinema'),
  binghatti: local('portfolio/binghatti-cladding'),
  gems: local('portfolio/gems-auditorium'),
  alYasmina: local('portfolio/al-yasmina-auditorium'),
  northGate: local('portfolio/north-gate-hall'),
  nikkiBeach: local('portfolio/nikki-beach-decking'),
  pergola: local('portfolio/pool-pergola'),
}
