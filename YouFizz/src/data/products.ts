export interface Product {
  id: string;
  name: string;
  category: string;
  size: string;
  price: number;
}

export interface Category {
  id: string;
  name: string;
  emoji: string;
  products: Product[];
}

export const productCategories: Category[] = [
  {
    id: 'soft-drinks',
    name: 'Soft Drinks (Sodas)',
    emoji: '🥤',
    products: [
      { id: 'coke-original-500', name: 'Coca-Cola Original', category: 'soft-drinks', size: '500 mL', price: 37 },
      { id: 'coke-original-1.5', name: 'Coca-Cola Original', category: 'soft-drinks', size: '1.5 L', price: 65 },
      { id: 'coke-zero', name: 'Coca-Cola Zero Sugar', category: 'soft-drinks', size: '500 mL', price: 35 },
      { id: 'pepsi-regular-500', name: 'Pepsi Regular', category: 'soft-drinks', size: '500 mL', price: 33 },
      { id: 'pepsi-regular-1.5', name: 'Pepsi Regular', category: 'soft-drinks', size: '1.5 L', price: 62 },
      { id: 'pepsi-max', name: 'Pepsi Max / Zero Sugar', category: 'soft-drinks', size: '500 mL', price: 34 },
      { id: 'royal-orange', name: 'Royal Tru-Orange', category: 'soft-drinks', size: '500 mL', price: 35 },
      { id: 'rc-cola', name: 'RC Cola', category: 'soft-drinks', size: '500 mL', price: 30 },
    ],
  },
  {
    id: 'fruit-flavored',
    name: 'Fruit-Flavored Carbonated Drinks',
    emoji: '🍊',
    products: [
      { id: 'royal-lemon', name: 'Royal Tru-Lemon', category: 'fruit-flavored', size: '500 mL', price: 35 },
      { id: 'zesto-orange', name: 'Zest-O Dalandan Soda', category: 'fruit-flavored', size: '500 mL', price: 32 },
      { id: 'popple-apple', name: 'Popple Apple-Flavored Soda', category: 'fruit-flavored', size: '500 mL', price: 28 },
      { id: 'okf-strawberry', name: 'OKF Sparkling Strawberry', category: 'fruit-flavored', size: '350 mL', price: 55 },
      { id: 'elisha-kiwi', name: 'Elisha Kiwi-Watermelon Sparkling Drink', category: 'fruit-flavored', size: '350 mL', price: 60 },
      { id: 'welchs-grape', name: 'Welch\'s Sparkling White Grape Juice', category: 'fruit-flavored', size: '750 mL', price: 320 },
    ],
  },
  {
    id: 'tonic-waters',
    name: 'Tonic Waters & Mixers',
    emoji: '🧃',
    products: [
      { id: 'schweppes-tonic', name: 'Schweppes Tonic Water', category: 'tonic-waters', size: '330 mL', price: 65 },
      { id: 'schweppes-club', name: 'Schweppes Club Soda', category: 'tonic-waters', size: '330 mL', price: 60 },
      { id: 'fever-tree-indian', name: 'Fever-Tree Indian Tonic Water', category: 'tonic-waters', size: '200 mL', price: 110 },
      { id: 'fever-tree-med', name: 'Fever-Tree Mediterranean Tonic Water', category: 'tonic-waters', size: '200 mL', price: 115 },
      { id: 'canada-dry-tonic', name: 'Canada Dry Tonic Water', category: 'tonic-waters', size: '355 mL', price: 95 },
      { id: 'singha-soda', name: 'Singha Soda Water', category: 'tonic-waters', size: '325 mL', price: 80 },
    ],
  },
  {
    id: 'energy-drinks',
    name: 'Carbonated Energy / Caffeinated Drinks',
    emoji: '⚡',
    products: [
      { id: 'sting-energy', name: 'Sting Energy Drink', category: 'energy-drinks', size: '300 mL', price: 25 },
      { id: 'cobra-energy', name: 'Cobra Energy Drink', category: 'energy-drinks', size: '350 mL', price: 28 },
      { id: 'summit-energy', name: 'Summit Energy Drink', category: 'energy-drinks', size: '350 mL', price: 35 },
      { id: 'red-bull', name: 'Red Bull', category: 'energy-drinks', size: '250 mL', price: 125 },
      { id: 'samurai-energy', name: 'Samurai Energy Drink', category: 'energy-drinks', size: '350 mL', price: 27 },
      { id: 'lipovitan-d', name: 'Lipovitan D Energy Drink', category: 'energy-drinks', size: '150 mL', price: 45 },
    ],
  },
  {
    id: 'sparkling-water',
    name: 'Sparkling Water / Seltzers',
    emoji: '💧',
    products: [
      { id: 'perrier-330', name: 'Perrier Sparkling Mineral Water', category: 'sparkling-water', size: '330 mL', price: 75 },
      { id: 'perrier-750', name: 'Perrier Sparkling Mineral Water', category: 'sparkling-water', size: '750 mL', price: 140 },
      { id: 'san-pellegrino-250', name: 'San Pellegrino Sparkling Mineral Water', category: 'sparkling-water', size: '250 mL', price: 70 },
      { id: 'san-pellegrino-500', name: 'San Pellegrino Sparkling Mineral Water', category: 'sparkling-water', size: '500 mL', price: 120 },
      { id: 'wilkins-sparkling', name: 'Wilkins Sparkling Water', category: 'sparkling-water', size: '320 mL', price: 35 },
      { id: 'natures-spring', name: 'Nature\'s Spring Sparkling Water', category: 'sparkling-water', size: '330 mL', price: 30 },
      { id: 'wild-one-sparkling', name: 'Wild One Organic Sparkling Water', category: 'sparkling-water', size: '330 mL', price: 85 },
      { id: 'aqua-pura', name: 'Aqua Pura Sparkling Water', category: 'sparkling-water', size: '500 mL', price: 40 },
    ],
  },
];
