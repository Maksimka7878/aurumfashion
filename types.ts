export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  department: 'WOMEN' | 'MEN' | 'OBJECTS' | 'UNISEX';
  description: string;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export type ViewState = 'HOME' | 'WOMEN' | 'MEN' | 'OBJECTS' | 'COLLECTIONS' | 'ARCHIVE';