
export interface Destination {
  id: string;
  name: string;
  location: string;
  description: string;
  image: string;
  price: string;
  rating: number;
  category: 'Asia' | 'Europe' | 'America' | 'Local' | 'Luxury' | 'Adventure';
  tags: string[];
}

export interface Package {
  id: string;
  title: string;
  duration: string;
  price: string;
  features: string[];
  image: string;
}

export interface Review {
  id: string;
  user: string;
  comment: string;
  avatar: string;
  rating: number;
}
