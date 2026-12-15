import { Component } from '@angular/core';
import { LanguageService } from '../services/language.service';

@Component({ selector: 'lr-ingredient-notes', standalone: true, templateUrl: './ingredient-notes.component.html',
  styleUrl: './ingredient-notes.component.css'})
export class IngredientNotesComponent { constructor(readonly language: LanguageService) {} }
