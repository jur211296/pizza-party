import { Ingredient, IngredientCategory } from './types';

// TUS CLAVES CONFIGURADAS
export const GEMINI_API_KEY = "AIzaSyDG3d2jBVo0aEGMEQbnNVcyLpwfVotzmDo"; 
export const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbw3BWut-BsHGkYfJ-nfuSseF1AOBYfM-OrYkayBIABreqj10nkN7nHl11yhVzpg_arZOg/exec"; 

export const INGREDIENTS: Ingredient[] = [
  { id: 'sauce-tomato', name: 'Salsa de Tomate Clásica', category: IngredientCategory.BASE, emoji: '🍅' },
  { id: 'sauce-bbq', name: 'Salsa BBQ', category: IngredientCategory.BASE, emoji: '🍖' },
  { id: 'sauce-white', name: 'Salsa Blanca (Bechamel)', category: IngredientCategory.BASE, emoji: '🤍' },
  { id: 'sauce-pesto', name: 'Pesto Genovese', category: IngredientCategory.BASE, emoji: '🌿' },
  { id: 'sauce-none', name: 'Sin Salsa (Bianca)', category: IngredientCategory.BASE, emoji: '🚫' },
  { id: 'cheese-mozzarella', name: 'Mozzarella', category: IngredientCategory.CHEESE, emoji: '🧀' },
  { id: 'cheese-parmesan', name: 'Parmesano', category: IngredientCategory.CHEESE, emoji: '🧀' },
  { id: 'cheese-gorgonzola', name: 'Gorgonzola', category: IngredientCategory.CHEESE, emoji: '🧀' },
  { id: 'cheese-provolone', name: 'Provolone', category: IngredientCategory.CHEESE, emoji: '🧀' },
  { id: 'cheese-vegan', name: 'Queso Vegano', category: IngredientCategory.CHEESE, emoji: '🌱' },
  { id: 'cheese-goat', name: 'Queso de Cabra', category: IngredientCategory.CHEESE, emoji: '🐐' },
  { id: 'meat-pepperoni', name: 'Pepperoni', category: IngredientCategory.MEAT, emoji: '🍕' },
  { id: 'meat-ham', name: 'Jamón Cocido', category: IngredientCategory.MEAT, emoji: '🍖' },
  { id: 'meat-bacon', name: 'Tocino Crujiente', category: IngredientCategory.MEAT, emoji: '🥓' },
  { id: 'meat-sausage', name: 'Salchicha Italiana', category: IngredientCategory.MEAT, emoji: '🌭' },
  { id: 'meat-chicken', name: 'Pollo', category: IngredientCategory.MEAT, emoji: '🍗' },
  { id: 'meat-prosciutto', name: 'Prosciutto', category: IngredientCategory.MEAT, emoji: '🥩', isPremium: true },
  { id: 'meat-chorizo', name: 'Chorizo Español', category: IngredientCategory.MEAT, emoji: '🥘' },
  { id: 'veg-mushroom', name: 'Champiñones', category: IngredientCategory.VEGGIE, emoji: '🍄' },
  { id: 'veg-onion', name: 'Cebolla Morada', category: IngredientCategory.VEGGIE, emoji: '🧅' },
  { id: 'veg-peppers', name: 'Pimientos', category: IngredientCategory.VEGGIE, emoji: '🫑' },
  { id: 'veg-olives', name: 'Aceitunas Negras', category: IngredientCategory.VEGGIE, emoji: '🫒' },
  { id: 'veg-spinach', name: 'Espinaca Baby', category: IngredientCategory.VEGGIE, emoji: '🍃' },
  { id: 'veg-tomato', name: 'Tomate Cherry', category: IngredientCategory.VEGGIE, emoji: '🍅' },
  { id: 'veg-pineapple', name: 'Piña (Polémico)', category: IngredientCategory.VEGGIE, emoji: '🍍' },
  { id: 'veg-corn', name: 'Maíz Dulce', category: IngredientCategory.VEGGIE, emoji: '🌽' },
  { id: 'spec-truffle', name: 'Aceite de Trufa', category: IngredientCategory.SPECIAL, emoji: '🍄', isPremium: true },
  { id: 'spec-honey', name: 'Miel Picante (Hot Honey)', category: IngredientCategory.SPECIAL, emoji: '🍯' },
  { id: 'spec-egg', name: 'Huevo', category: IngredientCategory.SPECIAL, emoji: '🥚' },
  { id: 'spec-basil', name: 'Albahaca Fresca', category: IngredientCategory.FINISH, emoji: '🌿' },
  { id: 'spec-oregano', name: 'Orégano', category: IngredientCategory.FINISH, emoji: '🌿' },
  { id: 'spec-chili', name: 'Hojuelas de Chile', category: IngredientCategory.FINISH, emoji: '🌶️' },
];