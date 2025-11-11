export interface Recipe {
  id: number;
  title: string;
  chapter: string;
  petType: 'dog' | 'cat' | 'both';
  ingredients: string[];
  instructions: string;
  category: 'meal' | 'baked' | 'frozen' | 'special';
}

export interface ToxicFood {
  name: string;
  description?: string;
}
