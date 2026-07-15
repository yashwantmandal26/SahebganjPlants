export type PlantCategory = 'Indoor plants' | 'Outdoor plants' | 'Fruit plants' | 'Flower plants';

export type PlantProduct = {
  id: string;
  name: string;
  price: number;
  category: PlantCategory;
  imageUrl: string;
  description?: string;
};

export type CartItem = PlantProduct & {
  quantity: number;
};
