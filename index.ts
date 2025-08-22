// Type for individual review of a service
export interface Review {
  id: number;
  name: string;
  rating: number;
  comment: string;
  date: string; // Can be formatted as 'YYYY-MM-DD'
}

// Type for an individual service (DJ, Photographer, Caterer, etc.)
export interface Service {
  id: string;
  name: string;
  price: number;
  rating: number;
  available: boolean;
  category: 'DJ' | 'Photographer' | 'Caterer';
  location: string;
  images: string[]; // Array of image URLs
  description: string;
  reviews: Review[];
  availableDat
