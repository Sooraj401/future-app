import { Coordinates } from "@/services/location.service";

export type ShopCategory =
  | "Clothing"
  | "Mobiles"
  | "Electronics"
  | "Footwear"
  | "Jewellery"
  | "Supermarkets"
  | "Restaurants/Food"
  | "Furniture"
  | "Home & Buildware"
  | "Beauty"
  | "Automotive"
  | "Other";

export interface ShopItem {
  id: string;
  slug: string;
  name: string;
  category: ShopCategory;
  rating: number;
  reviewCount: number;
  locality: string;
  address: string;
  coords: Coordinates;
  isOpen: boolean;
  openingHours: string;
  verified: boolean;
  featured: boolean;
  coverImage: string;
  logo?: string;
  about: string;
  gallery: string[];
  productCategories: string[];
  phone: string;
  whatsapp: string;
}

export type ServiceCategory =
  | "Plumber"
  | "Electrician"
  | "Mechanic"
  | "Carpenter"
  | "AC Repair"
  | "Painter"
  | "Home Cleaning"
  | "Appliance Repair"
  | "RO Service"
  | "Civil Work"
  | "Other Services";

export interface ServiceProvider {
  id: string;
  slug: string;
  name: string;
  photo: string;
  category: ServiceCategory;
  locality: string;
  serviceAreas: string[];
  experienceYears: number;
  availability: "Available" | "Busy" | "On Call";
  workingHours: string;
  rating: number;
  verified: boolean;
  about: string;
  servicesOffered: string[];
  gallery: string[];
  phone: string;
  whatsapp: string;
  coords: Coordinates;
}

export type DestinationCategory =
  | "Nature"
  | "Waterfalls"
  | "Hills"
  | "Adventure"
  | "Heritage"
  | "Viewpoints"
  | "Food"
  | "Stays";

export interface TouristDestination {
  id: string;
  slug: string;
  name: string;
  category: DestinationCategory;
  locality: string;
  rating: number;
  shortDescription: string;
  about: string;
  heroImage: string;
  gallery: string[];
  coords: Coordinates;
  timings: string;
  entryFee: string;
  bestTime: string;
  thingsToDo: string[];
  visitorInfo: string;
  nearbyAttractions: string[];
  contactPhone?: string;
  featured?: boolean;
  popular?: boolean;
}

export type UpdateCategory =
  | "Panchayat"
  | "Government"
  | "Agriculture"
  | "KSEB"
  | "Health"
  | "Education"
  | "Community"
  | "Spice Rates"
  | "Other";

export interface LocalUpdate {
  id: string;
  title: string;
  category: UpdateCategory;
  description: string;
  date: string;
  source: string;
  locality: string;
  isImportant: boolean;
  image?: string;
  spicePriceInfo?: {
    item: string;
    price: string;
    unit: string;
    trend?: "up" | "down" | "steady";
  };
}

export interface LocalOffer {
  id: string;
  title: string;
  shopName: string;
  locality: string;
  discountBadge: string;
  validTill: string;
  description: string;
}

export type ContactGroup =
  | "Emergency"
  | "Police"
  | "Ambulance"
  | "Fire & Rescue"
  | "Hospital"
  | "KSEB"
  | "Water Authority"
  | "Panchayat"
  | "Government offices"
  | "Banks"
  | "Schools"
  | "Religious institutions"
  | "Gas agencies";

export interface ContactEntry {
  id: string;
  name: string;
  group: ContactGroup;
  isEmergency: boolean;
  locality: string;
  address: string;
  phone: string;
  whatsapp?: string;
  coords?: Coordinates;
}