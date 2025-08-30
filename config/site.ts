export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "Dishcovery",
  description: "Discover flavors from every corner of the world.",
  navItems: [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "Search",
      href: "/recipe/search#search",
    },
    {
      label: "All Recipes",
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
      href: "/recipe/search#search",
    },
    {
      label: "All Recipes",
      href: "/recipe/all",
    },
  ],
  links: {
    github: "https://github.com/Huzaifa-Farooq/",
  },
};
