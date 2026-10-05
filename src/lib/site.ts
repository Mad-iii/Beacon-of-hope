export const site = {
  name: "Beacon of Hope",
  tagline: "Therapy and early intervention for children with special needs",
  whatsapp: "923294217950",
  phone: "+92 329 4217950",
  email: "info@example.com",
  address: "Street, Area, City, Pakistan",
  hours: "Mon – Sat, 9:00 am – 6:00 pm",
  nav: [
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Understanding", href: "/understanding" },
    { label: "Our Team", href: "/team" },
    { label: "Testimonials", href: "/testimonials" },
  ],
  services: [
    { slug: "speech-therapy", title: "Speech & Language Therapy" },
    { slug: "physiotherapy", title: "Physiotherapy" },
    { slug: "occupational-therapy", title: "Occupational Therapy" },
    { slug: "behavioral-therapy", title: "Behavioral Therapy" },
    { slug: "special-education", title: "Special Education" },
    { slug: "parent-training", title: "Parent Training" },
  ],
} as const;