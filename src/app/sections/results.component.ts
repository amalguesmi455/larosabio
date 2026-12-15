import { Component } from '@angular/core';
import { LanguageService } from '../services/language.service';

@Component({ selector: 'lr-results', standalone: true, templateUrl: './results.component.html',
  styleUrl: './results.component.css'})
export class ResultsComponent { constructor(readonly language: LanguageService) {} }
