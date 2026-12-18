export const site = {
  name: "SABi!",
  tagline: "The Art of Being Skilled.",
  description: "SABi! is a creative design practice working across graphic design, branding and creative strategy. With a thoughtful yet unconventional approach, he explores ideas from different perspectives to create distinctive designs that help ideas communicate with clarity and personality.",
  url: "https://example.pages.dev",
  email: "samadedeji75@gmail.com",
  whatsapp: "https://wa.me/2348161560444",
  location: "Lagos, Nigeria",
  socials: [
    { label: "Instagram", url: "{{INSTAGRAM_URL}}" },
    { label: "X", url: "{{X_URL}}" },
    { label: "Behance", url: "{{BEHANCE_URL}}" },
  ],
  marquee: ["Branding", "Mascots", "Packaging", "Flyers", "Social media", "Album art"],
  services: [
    { title: "Brand identity", text: "{{SERVICE_1_TEXT}}" },
    { title: "Packaging and labels", text: "{{SERVICE_2_TEXT}}" },
    { title: "Social and flyers", text: "{{SERVICE_3_TEXT}}" },
  ],
  gridMarkEvery: 5,
  nav: [
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  heroWords: ["Design", "that", "hits."],
} as const;
