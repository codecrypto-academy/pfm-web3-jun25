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
      label: "Entities",
      navItems: [
        {
          label: "Administrators",
          href: "/admins",
        },
        {
          label: "Producers",
          href: "/producers",
        },
        {
          label: "Factories",
          href: "/factories",
        },
        {
          label: "Products",
          href: "/products",
        },
        {
          label: "Distributors",
          href: "/distributors",
        },
        {
          label: "Retailers",
          href: "/retailers",
        },
      ]
    },
    {
      label: "Transfers",
      navItems: [
        {
          label: "Transfers to Factory",
          href: "/transfers-to-factories",
        },
        {
          label: "Transfers to Distributor",
          href: "/transfers-to-distributors",
        },
        {
          label: "Transfers to Retailer",
          href: "/transfers-to-retailers",
        },
      ]
    }
  ],
  navMenuItems: [
    {
      label: "Administrators",
      href: "/admins",
    },
    {
      label: "Producers",
      href: "/producers",
    },
    {
      label: "Factories",
      href: "/factories",
    },
    {
      label: "Products",
      href: "/products",
    },
    {
      label: "Distributors",
      href: "/distributors",
    },
    {
      label: "Retailers",
      href: "/retailers",
    },
    {
      label: "Transfers to Factory",
      href: "/transfers-to-factories",
    },
    {
      label: "Transfers to Distributor",
      href: "/transfers-to-distributors",
    },
    {
      label: "Transfers to Retailer",
      href: "/transfers-to-retailers",
    }
  ],
  links: {
    github: "https://github.com/heroui-inc/heroui",
    twitter: "https://twitter.com/hero_ui",
    docs: "https://heroui.com",
    discord: "https://discord.gg/9b6yyZKmH4",
    sponsor: "https://patreon.com/jrgarciadev",
  },
};
