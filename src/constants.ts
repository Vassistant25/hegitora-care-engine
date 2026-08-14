import type { Category, CareNavigationItem, TrustBenefit } from "./types";

export const BRAND_NAME = "HEGITORA Care";
export const OS_NAME = "HEGITORA OS";

export const CATEGORIES: Category[] = [
  { id: "barber", name: "Barber", description: "Professional haircuts and grooming", icon: "Scissors", active: true, displayOrder: 1, createdAt: "2025-01-01", updatedAt: "2025-01-01" },
  { id: "salon", name: "Salon", description: "Hair styling, braiding, and treatments", icon: "Sparkle", active: true, displayOrder: 2, createdAt: "2025-01-01", updatedAt: "2025-01-01" },
  { id: "nails", name: "Nails", description: "Manicure, pedicure, and nail art", icon: "PaintBrush", active: true, displayOrder: 3, createdAt: "2025-01-01", updatedAt: "2025-01-01" },
  { id: "beauty", name: "Beauty & Parlour", description: "Skincare, makeup, and beauty treatments", icon: "Palette", active: true, displayOrder: 4, createdAt: "2025-01-01", updatedAt: "2025-01-01" },
  { id: "boda", name: "Boda Boda", description: "Motorcycle taxi and quick rides", icon: "Motorcycle", active: true, displayOrder: 5, createdAt: "2025-01-01", updatedAt: "2025-01-01" },
  { id: "mama-mboga", name: "Mama Mboga", description: "Fresh produce and local groceries", icon: "ShoppingBag", active: true, displayOrder: 6, createdAt: "2025-01-01", updatedAt: "2025-01-01" },
  { id: "boutique", name: "Boutique", description: "Fashion, clothing, and accessories", icon: "TShirt", active: true, displayOrder: 7, createdAt: "2025-01-01", updatedAt: "2025-01-01" },
  { id: "repairs", name: "Repairs", description: "Electronics, phone, and gadget repairs", icon: "Toolbox", active: true, displayOrder: 8, createdAt: "2025-01-01", updatedAt: "2025-01-01" },
  { id: "shops", name: "Shops", description: "Corner shops, kiosks, and local retail", icon: "Storefront", active: true, displayOrder: 9, createdAt: "2025-01-01", updatedAt: "2025-01-01" },
  { id: "cleaning", name: "Cleaning", description: "Home and office cleaning services", icon: "Broom", active: true, displayOrder: 10, createdAt: "2025-01-01", updatedAt: "2025-01-01" },
  { id: "fundi", name: "Fundi", description: "Handymen, carpentry, and skilled trades", icon: "Wrench", active: true, displayOrder: 11, createdAt: "2025-01-01", updatedAt: "2025-01-01" },
  { id: "auto", name: "Auto Services", description: "Car repair, wash, and maintenance", icon: "Car", active: true, displayOrder: 12, createdAt: "2025-01-01", updatedAt: "2025-01-01" },
  { id: "food", name: "Food", description: "Local restaurants, meals, and catering", icon: "ForkKnife", active: true, displayOrder: 13, createdAt: "2025-01-01", updatedAt: "2025-01-01" },
  { id: "delivery", name: "Delivery", description: "Package and goods delivery services", icon: "Truck", active: true, displayOrder: 14, createdAt: "2025-01-01", updatedAt: "2025-01-01" },
  { id: "more", name: "More", description: "Other local services near you", icon: "DotsThree", active: true, displayOrder: 15, createdAt: "2025-01-01", updatedAt: "2025-01-01" },
];

export const CUSTOMER_NAV: CareNavigationItem[] = [
  { label: "Explore", path: "/explore", icon: "Compass", enabled: true, description: "Browse all services" },
  { label: "My Orders", path: "/orders", icon: "ClipboardText", enabled: false, badge: "Soon", description: "Track your orders" },
  { label: "Favorites", path: "/favorites", icon: "Heart", enabled: false, badge: "Soon", description: "Saved services" },
  { label: "Notifications", path: "/notifications", icon: "Bell", enabled: false, badge: "Soon", description: "Updates and alerts" },
];

export const PROVIDER_NAV: CareNavigationItem[] = [
  { label: "Dashboard", path: "/provider/dashboard", icon: "SquaresFour", enabled: false, badge: "Soon", description: "Manage your business" },
  { label: "My Services", path: "/provider/services", icon: "List", enabled: false, badge: "Soon", description: "List and manage services" },
  { label: "Earnings", path: "/provider/earnings", icon: "HandCoins", enabled: false, badge: "Soon", description: "Track earnings" },
  { label: "Settings", path: "/provider/settings", icon: "Gear", enabled: false, badge: "Soon", description: "Account settings" },
];

export const LOCATION_PRESETS = [
  "Nairobi Central",
  "Westlands",
  "Mombasa Road",
  "Kilimani",
  "Nakuru Town",
  "Eldoret CBD",
];

export const TRUST_BENEFITS: TrustBenefit[] = [
  {
    icon: "MagnifyingGlass",
    title: "Discover",
    description: "Find trusted local services near you with verified providers and real reviews.",
  },
  {
    icon: "Handshake",
    title: "Connect",
    description: "Directly message and connect with service providers in your community.",
  },
  {
    icon: "Lightning",
    title: "Convenience",
    description: "Book, order, and pay from one platform — no more running around.",
  },
];

export const FOOTER_LINKS = {
  company: [
    { label: "About HEGITORA", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
    { label: "Blog", href: "#" },
  ],
  services: [
    { label: "All Services", href: "#" },
    { label: "For Providers", href: "#" },
    { label: "For Businesses", href: "#" },
    { label: "Safety & Trust", href: "#" },
  ],
  support: [
    { label: "Help Center", href: "#" },
    { label: "Safety Tips", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Privacy Policy", href: "#" },
  ],
  social: [
    { label: "Facebook", href: "#", icon: "FacebookLogo" },
    { label: "Twitter", href: "#", icon: "TwitterLogo" },
    { label: "Instagram", href: "#", icon: "InstagramLogo" },
  ],
};