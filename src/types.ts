export type PropertyType = 'Luxury Apartment' | 'Penthouse' | 'Luxury Villa' | 'Beach House' | 'Farmhouse' | 'Luxury Bungalow';

export type PriceRange = '₹2Cr – ₹5Cr' | '₹5Cr – ₹10Cr' | '₹10Cr – ₹25Cr' | '₹25Cr+';

export interface Property {
  id: string;
  name: string;
  city: string;
  location: string;
  price: number;
  priceFormatted: string;
  type: PropertyType;
  bedrooms: number;
  bathrooms: number;
  area: number; // in sq ft
  amenities: string[];
  images: string[];
  description: string;
  isFeatured?: boolean;
  collection?: string;
  status: 'Available' | 'Sold' | 'Rented';
  verified?: boolean;
}

export interface City {
  id: string;
  name: string;
  image: string;
  propertyCount: number;
}

export interface Collection {
  id: string;
  name: string;
  description: string;
  image: string;
  filter: (p: Property) => boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  mobile: string;
  profilePic?: string;
  role: 'user' | 'admin';
}

export interface TourRequest {
  id: string;
  userId: string;
  propertyId: string;
  propertyName: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  message?: string;
}

export interface ContactRequest {
  id: string;
  userId: string;
  propertyId: string;
  propertyName: string;
  message: string;
  status: 'pending' | 'responded';
}
