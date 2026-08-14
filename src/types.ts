export type UserRole = "Customer" | "Provider" | "Business" | "Admin";

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  active: boolean;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface CareNavigationItem {
  label: string;
  path: string;
  icon: string;
  enabled: boolean;
  badge?: string;
  description?: string;
}

export interface LocationState {
  selected: string;
  presets: string[];
  useGps: boolean;
}

export interface ProviderShell {
  id: string;
  name: string;
  category: string;
  rating: number;
  reviewCount: number;
  location: string;
  image: string;
  description: string;
  verified: boolean;
}

export interface TrustBenefit {
  icon: string;
  title: string;
  description: string;
}