import type { PlantCategory, PlantProduct } from './types';

export const navigationCategories: PlantCategory[] = ['Indoor plants', 'Outdoor plants', 'Fruit plants', 'Flower plants'];

export const categoryHighlights = [
  {
    label: 'Daily Deals',
    category: 'Indoor plants' as PlantCategory,
    imageUrl: 'https://cdn.shopify.com/s/files/1/0598/1444/5195/files/image_d7O.webp?v=1737999888',
  },
  {
    label: 'Indoor',
    category: 'Indoor plants' as PlantCategory,
    imageUrl: 'https://cdn.shopify.com/s/files/1/0598/1444/5195/files/image_MoN.webp?v=1738000036',
  },
  {
    label: 'Outdoor',
    category: 'Outdoor plants' as PlantCategory,
    imageUrl: 'https://cdn.shopify.com/s/files/1/0598/1444/5195/files/Gladiolus_Mix_Colour_Bulbs.webp?v=1774450930',
  },
  {
    label: 'Fruits',
    category: 'Fruit plants' as PlantCategory,
    imageUrl: 'https://cdn.shopify.com/s/files/1/0598/1444/5195/files/CORIANDER_HYBRID_SEEDS.webp?v=1774441119',
  },
  {
    label: 'Flowers',
    category: 'Flower plants' as PlantCategory,
    imageUrl: 'https://cdn.shopify.com/s/files/1/0598/1444/5195/files/Marigold_African_MixHybrid_Seeds.webp?v=1774386105',
  },
];

export const demoPlants: PlantProduct[] = [
  {
    id: 'coriander-desi-vegetable-seeds',
    name: 'Coriander Desi Vegetable Seeds',
    price: 44,
    category: 'Fruit plants',
    imageUrl: 'https://cdn.shopify.com/s/files/1/0598/1444/5195/files/CORIANDER_HYBRID_SEEDS.webp?v=1774441119',
    description: 'Pack of 200 desi seeds with fast dispatch and strong germination.',
  },
  {
    id: 'marigold-african-mix-hybrid-seeds',
    name: 'Marigold (African Mix) Hybrid Seeds',
    price: 64,
    category: 'Flower plants',
    imageUrl: 'https://cdn.shopify.com/s/files/1/0598/1444/5195/files/Marigold_African_MixHybrid_Seeds.webp?v=1774386105',
    description: 'Hybrid flower seeds for a bright, easy-care seasonal bloom.',
  },
  {
    id: 'ranunculus-mix-bulbs',
    name: 'Ranunculus Mix Bulbs',
    price: 54,
    category: 'Flower plants',
    imageUrl: 'https://cdn.shopify.com/s/files/1/0598/1444/5195/files/Ranunculus_Mix_Bulbs.webp?v=175032949',
    description: 'Layered, rose-like blooms in a mixed color bulb pack.',
  },
  {
    id: 'dahlia-bambino-mix-hybrid-seeds',
    name: 'Dahila Bambino Mix Hybrid Seeds',
    price: 104,
    category: 'Flower plants',
    imageUrl: 'https://cdn.shopify.com/s/files/1/0598/1444/5195/products/DahilaBamino.png?v=1658902937',
    description: 'Compact flowering seeds with vivid seasonal color.',
  },
  {
    id: 'pack-of-6-bestseller-green-combo',
    name: 'Pack of 6 Bestseller Green Combo',
    price: 599,
    category: 'Indoor plants',
    imageUrl: 'https://cdn.shopify.com/s/files/1/0598/1444/5195/files/ChatGPT_Image_Jun_28_2026_06_33_25_P.webp?v=1782651898',
    description: 'Six bestselling green plants in one easy-care combo pack.',
  },
  {
    id: 'artificial-plant-dark-green',
    name: 'Artificial Plant Dark Green',
    price: 79,
    category: 'Indoor plants',
    imageUrl: 'https://cdn.shopify.com/s/files/1/0598/1444/5195/files/image_d7O.webp?v=1737999888',
    description: 'Decorative artificial greenery for desks, shelves, and rooms.',
  },
  {
    id: 'artificial-plant-golden',
    name: 'Artificial Plant Golden',
    price: 79,
    category: 'Indoor plants',
    imageUrl: 'https://cdn.shopify.com/s/files/1/0598/1444/5195/files/image_MoN.webp?v=1738000036',
    description: 'Warm-toned artificial decor with a premium nursery finish.',
  },
  {
    id: 'artificial-lotus-plant',
    name: 'Artificial Lotus Plant',
    price: 149,
    category: 'Outdoor plants',
    imageUrl: 'https://cdn.shopify.com/s/files/1/0598/1444/5195/files/image_XEL.webp?v=1738001448',
    description: 'Maintenance-free decorative lotus for elegant display styling.',
  },
  {
    id: 'red-pin-mushrooms-miniature',
    name: 'Red Pin Mushrooms Miniature',
    price: 20,
    category: 'Fruit plants',
    imageUrl: 'https://cdn.shopify.com/s/files/1/0598/1444/5195/files/white-Photoroom-2025-08-20T111149.975.webp?v=1755668522',
    description: 'Miniature decor piece with a playful, collectible look.',
  },
  {
    id: 'crinum-lily-bulbs',
    name: 'Crinum Lily Bulbs',
    price: 64,
    category: 'Flower plants',
    imageUrl: 'https://cdn.shopify.com/s/files/1/0598/1444/5195/files/ChatGPTImageJun19_2026_12_06_49PM.png?v=1781851024',
    description: 'Elegant flowering bulbs with fragrant trumpet-shaped blooms.',
  },
  {
    id: 'snake-lily-bulbs',
    name: 'Snake Lily Bulbs',
    price: 44,
    category: 'Flower plants',
    imageUrl: 'https://cdn.shopify.com/s/files/1/0598/1444/5195/files/ChatGPTImageJun19_2026_11_54_16AM.png?v=1781850267',
    description: 'Rare exotic bulbs with a dramatic collector appeal.',
  },
  {
    id: 'asiatic-pink-bulb',
    name: 'Asiatic Pink Bulb',
    price: 74,
    category: 'Flower plants',
    imageUrl: 'https://cdn.shopify.com/s/files/1/0598/1444/5195/files/white-Photoroom_3_a47ba247-1540-4229-9efa-ecf9882e6ed9.jpg?v=1758364355',
    description: 'Graceful pink lily bulb with strong stems and vivid blooms.',
  },
  {
    id: 'gladiolus-mix-flowering-bulbs',
    name: 'Gladiolus Mix Flowering Bulbs',
    price: 24,
    category: 'Outdoor plants',
    imageUrl: 'https://cdn.shopify.com/s/files/1/0598/1444/5195/files/Gladiolus_Mix_Colour_Bulbs.webp?v=1774450930',
    description: 'Tall mixed-color flowering bulbs for bold outdoor displays.',
  },
];
