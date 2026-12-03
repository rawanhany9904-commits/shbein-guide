export interface ShopItem {
  name: string;
  category: string;
  subCategory?: string;
  description?: string;
}

export interface StreetData {
  id: string;
  name: string;
  landmark: string;
  shops: ShopItem[];
}

export interface HighlightPlace {
  id: string;
  name: string;
  type: 'popular_food' | 'cafe_outing';
  street: string;
  area?: string;
  description: string;
  tags: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
