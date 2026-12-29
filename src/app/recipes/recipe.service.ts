import { EventEmitter } from '@angular/core';
import { Recipe } from './recipe.model';

export class RecipeService {
  recipeSelected = new EventEmitter<Recipe>();

  private recipes: Recipe[] = [
    new Recipe(
      'A Test Recipe',
      'This is simply a test',
      'https://hips.hearstapps.com/hmg-prod/images/tamales-1665344335.jpg?crop=1xw:1xh;center,top',
    ),
    new Recipe(
      'Another Test Recipe',
      'This is simply a test',
      'https://hips.hearstapps.com/hmg-prod/images/tamales-1665344335.jpg?crop=1xw:1xh;center,top',
    ),
  ];

  getRecipes() {
    //  Returns a copy of the array instead of the actual one:
    return this.recipes.slice();
  }
}
