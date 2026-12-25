export const siteConfig = {
  name: "New York Plumbing Experts",
  tagline: "Trusted 24/7 Plumbing Services in New York",
  logo: {
    src: "/plumbing-logo.png",
    alt: "New York Plumbing Experts logo",
  },
  description:
    "Emergency plumbers, water heater repair, drain cleaning and bathroom installations across New York City and the metro area. Licensed NYC plumbers with fast response in Manhattan, Brooklyn, Queens, the Bronx, Staten Island, Long Island and Westchester.",
  // Single source of truth for the live domain (canonical URLs, sitemap,
  // robots.txt, Open Graph, JSON-LD). Use the www host with no trailing slash.
  url: "https://www.plumbinginusa.com",
  phone: {
    display: "(800) 123-4567",
    tel: "+18001234567",
  },
  email: "hello@nyplumbingexperts.com",
  address: {
    street: "123 Trade Street",
    city: "New York",
    state: "NY",
    zip: "10001",
    country: "United States",
  },
  social: {
    facebook: "https://facebook.com",
    google: "https://google.com/maps",
  },
  hours: "24/7 Emergency Service in NYC",
  founded: 2010,
  serviceArea: "New York City & Metro Area",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/locations", label: "Locations" },
  { href: "/about", label: "About Us" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;
