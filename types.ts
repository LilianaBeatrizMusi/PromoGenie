export enum Sender {
  USER = 'user',
  AGENT = 'agent',
  SYSTEM = 'system'
}

export interface Promo {
  id: string;
  title: string;
  description: string;
  code: string;
  discount: string;
  category: 'Food' | 'Travel' | 'Shopping' | 'Services' | 'Entertainment';
  expiry: string;
  color: string;
}

export interface Message {
  id: string;
  sender: Sender;
  text: string;
  timestamp: number;
  relatedPromos?: Promo[]; // If the agent found promos, attach them here
  isThinking?: boolean;
}

export interface SearchParams {
  category?: string;
  keyword?: string;
}