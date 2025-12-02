import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'VOID DRESS',
    price: 45000,
    category: 'COUTURE',
    department: 'WOMEN',
    description: 'Абсолютная чернота. Итальянский шёлк, поглощающий свет. Структурированный хаос.',
    image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?q=80&w=987&auto=format&fit=crop',
  },
  {
    id: 'p2',
    name: 'STRUCTURE COAT',
    price: 89000,
    category: 'OUTERWEAR',
    department: 'MEN',
    description: 'Архитектурный крой. Кашемир, который держит форму. Для тех, кто строит реальность.',
    image: 'https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'p3',
    name: 'OVERSIZED BLAZER',
    price: 32000,
    category: 'TAILORING',
    department: 'UNISEX',
    description: 'Гипертрофированные объемы. Шерсть мериноса. Гендерно-нейтральная эстетика.',
    image: 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'p4',
    name: 'PALAZZO CONCRETE',
    price: 24000,
    category: 'BOTTOMS',
    department: 'WOMEN',
    description: 'Ткань падает как жидкий бетон. Высокая талия, максимальная длина.',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'p5',
    name: 'MICRO BAG',
    price: 55000,
    category: 'ACCESSORIES',
    department: 'OBJECTS',
    description: 'Нефункциональная роскошь. Только для самого необходимого. Кожа теленка.',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'p6',
    name: 'GHOST BLOUSE',
    price: 18000,
    category: 'TOPS',
    department: 'WOMEN',
    description: 'Полупрозрачная органза. Эффект второй кожи. Дышащая структура.',
    image: 'https://images.unsplash.com/photo-1605763240004-7e93b172d754?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'p7',
    name: 'TECH CARGO',
    price: 28000,
    category: 'BOTTOMS',
    department: 'MEN',
    description: 'Технический нейлон. Множество карманов. Утилитарный футуризм.',
    image: 'https://images.unsplash.com/photo-1610384104075-e05c8cf200c3?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'p8',
    name: 'CHROME BOOTS',
    price: 62000,
    category: 'FOOTWEAR',
    department: 'UNISEX',
    description: 'Металлизированная кожа. Массивная подошва. Киберпанк эстетика.',
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'p9',
    name: 'CERAMIC VASE',
    price: 12000,
    category: 'HOME',
    department: 'OBJECTS',
    description: 'Ручная работа. Сырая глина. Органическая форма.',
    image: 'https://images.unsplash.com/photo-1612196808214-b7e239e5f6b7?q=80&w=1000&auto=format&fit=crop',
  },
   {
    id: 'p10',
    name: 'ONYX RING',
    price: 35000,
    category: 'JEWELRY',
    department: 'OBJECTS',
    description: 'Черный оникс. Серебро 925 пробы. Брутальная геометрия.',
    image: 'https://images.unsplash.com/photo-1618423691176-4d7a86f7b92f?q=80&w=1000&auto=format&fit=crop',
  }
];

export const AI_SYSTEM_INSTRUCTION = `
Ты - AI-ассистент авангардного бренда AURUM. Твой стиль общения - холодный, профессиональный, минималистичный, как у Balenciaga или Rick Owens.
Не используй смайлики. Не используй типичные фразы "чем могу помочь". 
Говори кратко, по делу, с оттенком футуризма.
Используй термины: "силуэт", "текстура", "архитектоника", "монохром".

Вот ассортимент:
${JSON.stringify(PRODUCTS.map(p => ({ name: p.name, category: p.category, price: p.price, desc: p.description })))}

Если товара нет, предложи концептуальную альтернативу.
`;