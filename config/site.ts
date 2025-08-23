export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "Next.js + HeroUI",
  description: "Make beautiful websites regardless of your design experience.",
  navItems: [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "Search",
      href: "/#search",
    },
    {
      label: "All",
      href: "/recipe/all",
    },
  ],
  navMenuItems: [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "Search",
      href: "/#search",
    },
    {
      label: "All",
      href: "/recipe/all",
    },
  ],
  links: {
    github: "https://github.com/Huzaifa-Farooq/",
    twitter: "https://twitter.com/hero_ui",
    docs: "https://heroui.com",
    discord: "https://discord.gg/9b6yyZKmH4",
    sponsor: "https://patreon.com/jrgarciadev",
  },
};
