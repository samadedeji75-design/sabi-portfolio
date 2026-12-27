export const site = {
  name: "SABi!",
  tagline: "The Art of Being Skilled.",
  description: "Samuel Adedeji is a Lagos-based graphic designer and visual storyteller creating distinctive visual experiences through graphic design, branding and visual storytelling.",
  url: "https://example.pages.dev",
  email: "samadedeji75@gmail.com",
  whatsapp: "https://wa.me/2348161560444",
  location: "Lagos, Nigeria",
  socials: [
    { label: "Instagram", url: "{{INSTAGRAM_URL}}" },
    { label: "X", url: "{{X_URL}}" },
    { label: "Behance", url: "{{BEHANCE_URL}}" },
  ],
  marquee: ["Branding", "Logo design", "Packaging", "Flyers", "Social media", "Visual communication"],
  services: [
    { title: "Branding & Identity", text: "I create visual identities that give brands a recognisable personality. From logo design to colour, typography and supporting brand elements, I focus on building cohesive visual systems." },
    { title: "Packaging & Labels", text: "I design product packaging and labels that combine visual appeal with clear communication. I explore colour, typography, layout and presentation to give products a distinct visual presence." },
    { title: "Promotional Design", text: "I create flyers, social media graphics and promotional materials for brands, businesses and creative projects. My focus is on making information visually engaging, clear and memorable." },
  ],
  gridMarkEvery: 5,
  nav: [
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  heroWords: ["DESIGN", "THAT", "HITS."],
  heroIdentity: "Samuel Adedeji | Graphic Designer & Visual Storyteller",
  heroIntroduction: "I turn ideas into distinctive visual experiences through graphic design, branding and visual storytelling.",
} as const;
