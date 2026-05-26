import { MenuItem } from './types';

export const EXTRAS_OPTIONS = [
  { id: 'shot', name: 'Shot Extra de Espresso', price: 4.50 },
  { id: 'chantilly', name: 'Chantilly Artesanal', price: 3.00 },
  { id: 'syrup_vanilla', name: 'Xarope de Baunilha', price: 3.50 },
  { id: 'syrup_caramel', name: 'Xarope de Caramelo Salgado', price: 3.50 },
  { id: 'chocolate', name: 'Calda de Chocolate Belga', price: 4.00 }
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Espresso Tradicional',
    description: 'Espresso curto com grãos de origem única selecionados, corpo denso, notas de chocolate amargo e uma crema aveludada impecável.',
    price: 7.90,
    category: 'espressos',
    categoryLabel: 'Espresso & Co.',
    image: 'https://images.unsplash.com/photo-1510972527409-cef190317e0c?q=80&w=600&auto=format&fit=crop',
    rating: 4.9,
    reviewsCount: 124,
    tags: ['Quente', 'Intenso', 'Sem Lactose'],
    customization: { hasMilk: false, hasSizes: true, hasExtras: true }
  },
  {
    id: '2',
    name: 'Cappuccino Italiano',
    description: 'A clássica sinfonia italiana: dose dupla de espresso, leite vaporizado delicadamente e uma leve e perfeita camada de espuma de leite.',
    price: 13.90,
    category: 'espressos',
    categoryLabel: 'Espresso & Co.',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53f?q=80&w=600&auto=format&fit=crop',
    rating: 4.8,
    reviewsCount: 98,
    tags: ['Quente', 'Cremoso', 'Contém Lactose'],
    customization: { hasMilk: true, hasSizes: true, hasExtras: true }
  },
  {
    id: '3',
    name: 'Latte Floquinho de Neve',
    description: 'Delicioso espresso premium com leite vaporizado cremoso e um sutil toque artesanal de coco ralado e chocolate branco.',
    price: 16.50,
    category: 'especiais',
    categoryLabel: 'Especiais do Barista',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600&auto=format&fit=crop',
    rating: 4.9,
    reviewsCount: 156,
    tags: ['Quente', 'Doce', 'Contém Lactose', 'Exclusivo'],
    customization: { hasMilk: true, hasSizes: true, hasExtras: true }
  },
  {
    id: '4',
    name: 'Cold Brew de Frutas Cítricas',
    description: 'Café extraído a frio por 18 horas, resultando em baixíssima acidez, combinado perfeitamente com suco fresco de laranja e gelo.',
    price: 15.00,
    category: 'gelados',
    categoryLabel: 'Bebidas Geladas',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=600&auto=format&fit=crop',
    rating: 4.7,
    reviewsCount: 64,
    tags: ['Gelado', 'Frutado', 'Vegano', 'Refrescante'],
    customization: { hasMilk: false, hasSizes: false, hasExtras: true }
  },
  {
    id: '5',
    name: 'Iced Caramel Macchiato',
    description: 'Leite gelado, xarope de baunilha, gelo e uma dose de espresso fresco derramada por cima, finalizada com nossa calda artesanal de caramelo salgado.',
    price: 17.50,
    category: 'gelados',
    categoryLabel: 'Bebidas Geladas',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=600&auto=format&fit=crop',
    rating: 4.8,
    reviewsCount: 112,
    tags: ['Gelado', 'Doce', 'Cremoso', 'Contém Lactose'],
    customization: { hasMilk: true, hasSizes: true, hasExtras: true }
  },
  {
    id: '6',
    name: 'Mocha Belga Gelado',
    description: 'Combinação gelada majestosa de ganache de chocolate belga, leite cremoso, gelo, nosso espresso encorpado e chantilly.',
    price: 18.90,
    category: 'gelados',
    categoryLabel: 'Bebidas Geladas',
    image: 'https://images.unsplash.com/photo-1534687941688-651cacd5c901?q=80&w=600&auto=format&fit=crop',
    rating: 4.9,
    reviewsCount: 89,
    tags: ['Gelado', 'Doce', 'Contém Lactose'],
    customization: { hasMilk: true, hasSizes: true, hasExtras: true }
  },
  {
    id: '7',
    name: 'Pão de Queijo Mineiro Gourmet',
    description: 'Receita tradicional de Minas Gerais usando blend de queijo canastra e meia cura. Casquinha crocante por fora e extrema maciez por dentro, servido quentinho.',
    price: 6.50,
    category: 'salgados',
    categoryLabel: 'Salgados & Lanches',
    image: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?q=80&w=600&auto=format&fit=crop',
    rating: 4.9,
    reviewsCount: 231,
    tags: ['Quente', 'Crocante', 'Sem Glúten'],
    customization: { hasMilk: false, hasSizes: false, hasExtras: false }
  },
  {
    id: '8',
    name: 'Croissant Recheado de Chocolate',
    description: 'Massa folhada incrivelmente crocante com manteiga francesa de alta qualidade, recheada generosamente com cremoso chocolate premium.',
    price: 14.90,
    category: 'doces',
    categoryLabel: 'Doces & Sobremesas',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=600&auto=format&fit=crop',
    rating: 4.8,
    reviewsCount: 145,
    tags: ['Folhado', 'Doce', 'Crocante'],
    customization: { hasMilk: false, hasSizes: false, hasExtras: false }
  },
  {
    id: '9',
    name: 'Torta Red Velvet Especial',
    description: 'Fatia de torta veludo vermelho com recheio à base de cream cheese levemente cítrico e adocicado, decorada com farelos de bolo.',
    price: 16.90,
    category: 'doces',
    categoryLabel: 'Doces & Sobremesas',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=600&auto=format&fit=crop',
    rating: 4.7,
    reviewsCount: 78,
    tags: ['Doce', 'Cremoso', 'Sofisticado'],
    customization: { hasMilk: false, hasSizes: false, hasExtras: false }
  },
  {
    id: '10',
    name: 'Waffle Cremoso de Morango',
    description: 'Waffle belga quentinho enriquecido com morangos frescos picados, uma generosa bola de sorvete de baunilha Bourbon e raspas finas de limão siciliano.',
    price: 19.50,
    category: 'doces',
    categoryLabel: 'Doces & Sobremesas',
    image: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=600&auto=format&fit=crop',
    rating: 4.9,
    reviewsCount: 104,
    tags: ['Doce', 'Especial', 'Quente'],
    customization: { hasMilk: false, hasSizes: false, hasExtras: false }
  },
  {
    id: '11',
    name: 'Toast Rústico de Abacate e Ovo',
    description: 'Fatia de pão de fermentação natural levain tostado na manteiga, purê rústico de abacate temperado com limão, azeite extra virgem, pimenta calabresa e um ovo perfeitamente pochê.',
    price: 21.90,
    category: 'salgados',
    categoryLabel: 'Salgados & Lanches',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=600&auto=format&fit=crop',
    rating: 4.8,
    reviewsCount: 167,
    tags: ['Salada', 'Nutritivo', 'Quente'],
    customization: { hasMilk: false, hasSizes: false, hasExtras: false }
  },
  {
    id: '12',
    name: 'Mocha Branco de Pistache',
    description: 'Nosso cappuccino com recheio irresistível de calda cremosa de pistache italiano legítimo, chocolate branco e finalizado com pistache picado.',
    price: 21.00,
    category: 'especiais',
    categoryLabel: 'Especiais do Barista',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600&auto=format&fit=crop', // let's share some similar look
    rating: 4.9,
    reviewsCount: 214,
    tags: ['Pistache', 'Quente', 'Doce', 'Exclusivo'],
    customization: { hasMilk: true, hasSizes: true, hasExtras: true }
  }
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Paula Siqueira',
    rating: 5,
    comment: 'O Espresso Tradicional é de outro mundo! Os grãos são muito frescos e dá pra sentir as notas de chocolate. Peço pelo site e quando chego na mesa já está servido.',
    date: '2026-05-24',
    coffeeOrdered: 'Espresso Tradicional'
  },
  {
    id: 't2',
    name: 'Guilherme Mendes',
    rating: 5,
    comment: 'Sou fanático pelo Iced Caramel Macchiato e pelo Toast de Abacate. O sistema de pedidos online deles é incrivelmente rápido e elegante!',
    date: '2026-05-22',
    coffeeOrdered: 'Iced Caramel Macchiato'
  },
  {
    id: 't3',
    name: 'Mariana Costa',
    rating: 5,
    comment: 'Waffle belga com morango perfeito! Amo o fato de ter a opção de leite de aveia para os cafés, facilitou minha vida intolerante a lactose de forma deliciosa.',
    date: '2026-05-20',
    coffeeOrdered: 'Latte Floquinho de Neve'
  }
];
