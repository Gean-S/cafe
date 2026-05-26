export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'espressos' | 'gelados' | 'salgados' | 'doces' | 'especiais';
  categoryLabel: string;
  image: string;
  rating: number;
  reviewsCount: number;
  tags: string[]; // e.g. ["Vegano", "Sem Glúten", "Quente", "Gelado", "Contém Lactose"]
  customization: {
    hasMilk: boolean;
    hasSizes: boolean;
    hasExtras: boolean;
  };
}

export type CoffeeSize = 'P' | 'M' | 'G';
export type MilkOption = 'Nenhum' | 'Integral' | 'Zero Lactose' | 'Leite de Aveia' | 'Leite de Amêndoas';

export interface CartItem {
  cartId: string; // unique reference because the same menuItem can have different choices
  menuItem: MenuItem;
  quantity: number;
  size?: CoffeeSize;
  milk?: MilkOption;
  extras: string[]; // e.g. ["Shot Extra", "Chantilly", "Xarope de Baunilha"]
  notes?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  customerName: string;
  orderType: 'mesa' | 'retirada';
  tableNumber?: string;
  paymentMethod: 'pix' | 'cartao' | 'dinheiro';
  status: 'recebido' | 'preparando' | 'pronto' | 'entregue';
  timestamp: string;
  estimatedMinutes: number;
}

export interface Feedback {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  coffeeOrdered?: string;
}
