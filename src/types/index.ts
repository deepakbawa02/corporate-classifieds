export type UserRole = "buyer" | "seller" | "admin";

export type ListingStatus = "active" | "sold" | "expired";

export type ListingCondition = "new" | "like_new" | "good" | "fair";

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  corporate_domain: string;
  role: UserRole;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  icon?: string;
  description?: string;
}

export interface Listing {
  id: string;
  seller_id: string;
  category_id: number;
  title: string;
  description: string;
  price: number;
  is_negotiable: boolean;
  condition: ListingCondition;
  location?: string;
  status: ListingStatus;
  created_at: string;
  updated_at: string;
  // Joined data
  seller?: Profile;
  category?: Category;
  images?: ListingImage[];
}

export interface ListingImage {
  id: string;
  listing_id: string;
  url: string;
  is_primary: boolean;
  created_at: string;
}

export interface SavedListing {
  user_id: string;
  listing_id: string;
  created_at: string;
  listing?: Listing;
}

export interface ListingFilters {
  search?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  condition?: ListingCondition;
  location?: string;
  sortBy?: "newest" | "price_asc" | "price_desc";
}
