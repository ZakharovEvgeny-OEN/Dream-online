export type Product = {
  id: string;
  title: string;
  price: number;
  oldPrice?: number;
  description?: string;
  rating?: number;
  reviews?: number;
  image: string;
  category: string;
};