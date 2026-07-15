import type { PlantCategory, PlantProduct } from './types';

export const navigationCategories: PlantCategory[] = ['Indoor plants', 'Outdoor plants', 'Fruit plants', 'Flower plants'];

export const categoryHighlights = [
  {
    label: 'Daily Deals',
    category: 'Indoor plants' as PlantCategory,
    imageUrl: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=500&q=80',
  },
  {
    label: 'Indoor',
    category: 'Indoor plants' as PlantCategory,
    imageUrl: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=500&q=80',
  },
  {
    label: 'Outdoor',
    category: 'Outdoor plants' as PlantCategory,
    imageUrl: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=500&q=80',
  },
  {
    label: 'Fruits',
    category: 'Fruit plants' as PlantCategory,
    imageUrl: 'https://images.unsplash.com/photo-1524593166156-312f362cada0?auto=format&fit=crop&w=500&q=80',
  },
  {
    label: 'Flowers',
    category: 'Flower plants' as PlantCategory,
    imageUrl: 'https://images.unsplash.com/photo-1468327768560-75b778cbb551?auto=format&fit=crop&w=500&q=80',
  },
];

export const demoPlants: PlantProduct[] = [
  {
    id: 'snake-plant',
    name: 'Snake Plant',
    price: 249,
    category: 'Indoor plants',
    imageUrl: 'https://images.unsplash.com/photo-1593691509543-c55fb32e8bba?auto=format&fit=crop&w=900&q=80',
    description: 'Easy-care air-purifying indoor favorite.',
  },
  {
    id: 'areca-palm',
    name: 'Areca Palm',
    price: 349,
    category: 'Indoor plants',
    imageUrl: 'https://images.unsplash.com/photo-1593482892540-3f0d5f8d7d73?auto=format&fit=crop&w=900&q=80',
    description: 'Soft tropical foliage for bright rooms.',
  },
  {
    id: 'bougainvillea',
    name: 'Bougainvillea',
    price: 199,
    category: 'Outdoor plants',
    imageUrl: 'https://images.unsplash.com/photo-1473773508845-188df298d2d8?auto=format&fit=crop&w=900&q=80',
    description: 'Bright outdoor bloom with low maintenance.',
  },
  {
    id: 'mango-sapling',
    name: 'Mango Sapling',
    price: 129,
    category: 'Fruit plants',
    imageUrl: 'https://images.unsplash.com/photo-1598515213692-5f0e0e2c47fb?auto=format&fit=crop&w=900&q=80',
    description: 'Fresh fruit plant for your home garden.',
  },
  {
    id: 'rose-plant',
    name: 'Rose Plant',
    price: 179,
    category: 'Flower plants',
    imageUrl: 'https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0?auto=format&fit=crop&w=900&q=80',
    description: 'Classic flowering plant with elegant blooms.',
  },
  {
    id: 'jasmine',
    name: 'Jasmine',
    price: 159,
    category: 'Flower plants',
    imageUrl: 'https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=900&q=80',
    description: 'Sweet-smelling flowering plant for balconies.',
  },
];
