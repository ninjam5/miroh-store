import type { NavLink } from "@/types";

export const SITE_NAME = "MIROH";
export const SITE_DESCRIPTION = "Premium streetwear and accessories for the modern era.";

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/#contact" },
];

export const SOCIAL_LINKS = {
  instagram: "https://instagram.com",
  twitter: "https://twitter.com",
  github: "https://github.com",
};

export const CATEGORIES = ["all", "clothing", "footwear", "accessories"] as const;

export const FEATURED_COUNT = 4;
