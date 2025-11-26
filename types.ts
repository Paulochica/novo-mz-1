export interface Product {
  id: number;
  title: string;
  price: number; // in Meticais (MT)
  imageUrl: string;
  category: string;
}

export interface ContactFormState {
  name: string;
  email: string;
  message: string;
}