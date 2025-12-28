
import { Destination, Package, Review } from './types';

export const WHATSAPP_LINK = "https://wa.me/917845140257?text=Hi, I want to book a trip!";
export const INSTAGRAM_LINK = "https://instagram.com/kesav_reigns";
export const AGENCY_LOCATION = "Dindigul, Tamil Nadu";
export const AGENCY_EMAIL = "kesavanroman50@gmail.com";

export const DESTINATIONS: Destination[] = [
  {
    id: '1',
    name: 'Santorini',
    location: 'Greece',
    description: 'Iconic white buildings and stunning Aegean sunsets. Experience the romantic charm of the Cyclades.',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&q=80&w=1200',
    price: '$1,200',
    rating: 4.9,
    category: 'Europe',
    tags: ['Romantic', 'Beach']
  },
  {
    id: '2',
    name: 'Kyoto',
    location: 'Japan',
    description: 'Ancient temples and serene cherry blossom gardens. A spiritual journey through Japanese history.',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=1200',
    price: '$1,500',
    rating: 4.8,
    category: 'Asia',
    tags: ['Culture', 'Historic']
  },
  {
    id: '3',
    name: 'Maldives',
    location: 'Indian Ocean',
    description: 'Luxury overwater bungalows in crystal clear waters. The ultimate private island getaway.',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&q=80&w=1200',
    price: '$2,400',
    rating: 5.0,
    category: 'Luxury',
    tags: ['Island', 'Resort']
  },
  {
    id: '4',
    name: 'Kodaikanal',
    location: 'Tamil Nadu, India',
    description: 'The Princess of Hill Stations. Mist-covered valleys and serene lakes just hours from Dindigul.',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=1200',
    price: '₹5,000',
    rating: 4.7,
    category: 'Local',
    tags: ['Nature', 'Hills']
  },
  {
    id: '5',
    name: 'Swiss Alps',
    location: 'Switzerland',
    description: 'World-class skiing and breathtaking mountain views. Discover the heart of Europe.',
    image: 'https://images.unsplash.com/photo-1531310197839-ccf54634509e?auto=format&fit=crop&q=80&w=1200',
    price: '$1,800',
    rating: 4.9,
    category: 'Adventure',
    tags: ['Snow', 'Sport']
  },
  {
    id: '6',
    name: 'Bali',
    location: 'Indonesia',
    description: 'Tropical paradise with lush jungles and spiritual vibes. Find your inner peace in Ubud.',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=1200',
    price: '$900',
    rating: 4.6,
    category: 'Asia',
    tags: ['Jungle', 'Beach']
  },
  {
    id: '7',
    name: 'Paris',
    location: 'France',
    description: 'The City of Light, romance, and artistic heritage. A timeless destination for all ages.',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=1200',
    price: '$1,100',
    rating: 4.7,
    category: 'Europe',
    tags: ['City', 'Romance']
  },
  {
    id: '8',
    name: 'Patagonia',
    location: 'Chile/Argentina',
    description: 'Rugged landscapes for the ultimate explorer. Glaciers, granite peaks, and endless horizons.',
    image: 'https://images.unsplash.com/photo-1517059224940-d4af9eec41b7?auto=format&fit=crop&q=80&w=1200',
    price: '$2,000',
    rating: 4.9,
    category: 'Adventure',
    tags: ['Trekking', 'Wild']
  }
];

export const GALLERY_IMAGES = [
  { url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800', title: 'Tropical Serenity' },
  { url: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=800', title: 'Mountain Reflection' },
  { url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=800', title: 'Canyon Depth' },
  { url: 'https://images.unsplash.com/photo-1519681393784-d120267953ba?auto=format&fit=crop&q=80&w=800', title: 'Starry Night Alps' },
  { url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=800', title: 'Forest Adventure' },
  { url: 'https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&q=80&w=800', title: 'Lake Tranquility' },
  { url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=800', title: 'Autumn Retreat' },
  { url: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&q=80&w=800', title: 'Waterfall Mist' },
];

export const PACKAGES: Package[] = [
  {
    id: 'p1',
    title: 'European Grandeur',
    duration: '12 Days / 11 Nights',
    price: '$3,499',
    features: ['Luxury Hotels', 'Private Guide', 'Gourmet Dining', 'Internal Flights'],
    image: 'https://images.unsplash.com/photo-1533929736458-ca588d08c8be?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'p2',
    title: 'Mystical Bali Escape',
    duration: '7 Days / 6 Nights',
    price: '$1,299',
    features: ['Yoga Retreat', 'Temple Tours', 'Beachfront Villa', 'Balinese Massage'],
    image: 'https://images.unsplash.com/photo-1537944434965-cf4679d1a598?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p3',
    title: 'Tamil Nadu Heritage',
    duration: '5 Days / 4 Nights',
    price: '₹25,000',
    features: ['Temple Circuit', 'Dindigul Cuisine', 'Hill Retreat', 'Heritage Walk'],
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&q=80&w=800'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    user: 'Arun Kumar',
    comment: 'Best travel agency in Dindigul! Handled everything for my Maldives trip perfectly. The attention to detail was top notch.',
    avatar: 'https://i.pravatar.cc/150?u=arun',
    rating: 5
  },
  {
    id: 'r2',
    user: 'Sarah Mitchell',
    comment: 'The 3D immersive planning sessions were amazing. I felt like I was already there before I even left home!',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
    rating: 5
  },
  {
    id: 'r3',
    user: 'Priya Mani',
    comment: 'Great service and very competitive prices for international tours. Kesav WanderWorld is definitely our go-to now.',
    avatar: 'https://i.pravatar.cc/150?u=priya',
    rating: 4
  }
];
