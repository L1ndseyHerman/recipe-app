import { EventEmitter, Injectable } from '@angular/core';
import { Recipe } from './recipe.model';
import { Ingredient } from '../shared/ingredient.model';
import { ShoppingListService } from '../shopping-list/shopping-list.service';

@Injectable()
export class RecipeService {
  recipeSelected = new EventEmitter<Recipe>();

  private recipes: Recipe[] = [
    //  I'm having trouble finding the same pictures as him,
    //  so I have some Tamales instead.
    new Recipe(
      'Tasty Schnitzel',
      'A super-tasty Schnitzel - just awesome!',
      'https://hips.hearstapps.com/hmg-prod/images/tamales-1665344335.jpg?crop=1xw:1xh;center,top',
      [new Ingredient('Meat', 1), new Ingredient('French Fries', 20)],
    ),
    new Recipe(
      'Big Fat Burger',
      'What else do you need to say?',
      'https://hips.hearstapps.com/hmg-prod/images/tamales-1665344335.jpg?crop=1xw:1xh;center,top',
      [new Ingredient('Buns', 2), new Ingredient('Meat', 1)],
    ),
  ];

  constructor(private slService: ShoppingListService) {}

  getRecipes() {
    //  Returns a copy of the array instead of the actual one:
    return this.recipes.slice();
  }

  getRecipe(index: number) {
    return this.recipes[index];
  }

  addIngredientsToShoppingList(ingredients: Ingredient[]) {
    this.slService.addIngredients(ingredients);
  }
}
