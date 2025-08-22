import { Service } from '../types';

export const mockServices: Service[] = [
  {
    id: '1',
    name: 'DJ Max',
    price: 1500,
    rating: 4.8,
    available: true,
    category: 'DJ',
    location: 'Los Angeles, CA',
    images: [
      'https://via.placeholder.com/400x300.png?text=DJ+Max',
      'https://via.placeholder.com/400x300.png?text=DJ+Setup',
    ],
    description: 'DJ Max provides a high-energy performance for any event, with a collection of top hits and crowd favorites.',
    reviews: [
      {
        id: 1,
        name: 'Sophia Brown',
        rating: 5,
        comment: 'Absolutely amazing! Kept everyone dancing all night.',
        date: '2025-08-20',
      },
      {
        id: 2,
        name: 'John Doe',
        rating: 4,
        comment: 'Great music selection, but arrived a bit late.',
        date: '2025-08-18',
      },
    ],
    availableDates: ['2025-09-01', '2025-09-10', '2025-09-15'],
  },
  {
    id: '2',
    name: 'Photographer Sue',
    price: 1200,
    rating: 4.9,
    available: true,
    category: 'Photograp
