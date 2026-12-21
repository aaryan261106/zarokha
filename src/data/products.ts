export interface Product {
  slug: string;
  name: string;
  category: 'Outerwear' | 'Jackets' | 'Everyday Essentials' | 'Signature Collection';
  description: string;
  image: string;
  alternateImage: string;
  colors: string[];
  sizes: string[];
  price: number | null;
  priceLabel: string;
  details: string;
}

export const products: Product[] = [
  {
    slug: 'rust-heritage-jacket',
    name: 'The Rust Heritage Jacket',
    category: 'Signature Collection',
    description: 'A distinctive expression of earthy elegance. Defined by a rich rust-brown tone and a refined silhouette, designed to bring character to everyday dressing.',
    image: '/images/rust-jacket.jpg',
    alternateImage: '/images/olive-jacket.jpg',
    colors: ['Rust brown'],
    sizes: [],
    price: null,
    priceLabel: 'Price to be announced',
    details: 'A considered outer layer for quiet transitions between places, seasons, and occasions. Further product details will be shared with the collection release.',
  },
  {
    slug: 'olive-heritage-jacket',
    name: 'The Olive Heritage Jacket',
    category: 'Outerwear',
    description: 'Understated by design. Its deep olive character brings a sense of quiet confidence to a versatile wardrobe.',
    image: '/images/olive-jacket.jpg',
    alternateImage: '/images/rust-jacket.jpg',
    colors: ['Deep olive'],
    sizes: [],
    price: null,
    priceLabel: 'Price to be announced',
    details: 'A refined everyday layer with an instinct for restraint. Further product details will be shared with the collection release.',
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export const collectionImages: Record<string, string> = {
  'Outerwear': '/images/olive-jacket.jpg',
  Jackets: '/images/rust-jacket.jpg',
  'Everyday Essentials': '/images/olive-jacket.jpg',
  'Signature Collection': '/images/rust-jacket.jpg',
};

export const categories = [
  { name: 'Outerwear', slug: 'outerwear', description: 'Layers with a quiet point of view.' },
  { name: 'Jackets', slug: 'jackets', description: 'Considered silhouettes for every day.' },
  { name: 'Everyday Essentials', slug: 'everyday-essentials', description: 'The foundation of a thoughtful wardrobe.' },
  { name: 'Signature Collection', slug: 'signature', description: 'Pieces that define the ZAROKHA perspective.' },
];
