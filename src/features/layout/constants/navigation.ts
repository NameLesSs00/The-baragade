export interface NavItem {
  label: string;
  labelKey: string;
  href: string;
  hasMenu?: boolean;
  menuType?: "destinations";
}

export const navItems: readonly NavItem[] = [
  { label: "Home", labelKey: "home", href: "/" },
  {
    label: "Experiences",
    labelKey: "destinations",
    href: "/destinations",
    hasMenu: true,
    menuType: "destinations",
  },
  { label: "All tours", labelKey: "trips", href: "/trips" },
  { label: "About", labelKey: "about", href: "/about" },
  { label: "Gallery", labelKey: "gallery", href: "/gallery" },
  { label: "Travel guide", labelKey: "blogs", href: "/blogs" },
] as const;
