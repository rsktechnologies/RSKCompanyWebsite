export const siteConfig = {
  name: "RSK TECHNOLOGIES GROUP",
  legalName: "RSK Technologies Group-SMC LTD",
  url: "https://rsktech.net",
  tagline: "Technology solutions tailored to your business needs.",
  description:
    "RSK Technologies Group is a Kampala, Uganda-based technology company delivering web and mobile app development, cloud and DevOps, cybersecurity, UI/UX, AI, and automation for businesses in Uganda, across Africa, and worldwide.",
  email: "rsktechgroup@gmail.com",
  telephone: "+256702189990",
  primaryCta: {
    label: "Book a discovery call",
    href: "/contact",
  },
  secondaryCta: {
    label: "Explore services",
    href: "/services",
  },
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
  { href: "/legal", label: "Legal" },
] as const;
