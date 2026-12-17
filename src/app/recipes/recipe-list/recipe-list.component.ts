import { Component, OnInit } from '@angular/core';
import { Recipe } from '../recipe.model';

@Component({
  selector: 'app-recipe-list',
  templateUrl: './recipe-list.component.html',
  styleUrl: './recipe-list.component.css',
})
export class RecipeListComponent implements OnInit {
  recipes: Recipe[] = [
    new Recipe(
      'A Test Recipe',
      'This is simply a test',
      'https://hips.hearstapps.com/hmg-prod/images/tamales-1665344335.jpg?crop=1xw:1xh;center,top',
    ),
    new Recipe(
      'A Test Recipe',
      'This is simply a test',
      'https://hips.hearstapps.com/hmg-prod/images/tamales-1665344335.jpg?crop=1xw:1xh;center,top',
    ),
  ];

  constructor() {}

  ngOnInit() {}
}
