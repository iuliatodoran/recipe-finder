export interface Recipe {
  id: string;
  title: string;
  description?: string;
  image?: string;
  cookTimeMinutes?: number;
  prepTimeMinutes?: number;
  servings?: number;
  ingredients: string[];
  steps: string[];
  tags?: string[];
}
export interface AIReciepesResponse { recipes: Recipe[]}