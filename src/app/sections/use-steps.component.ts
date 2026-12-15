import { Component } from '@angular/core';
import { LanguageService } from '../services/language.service';

@Component({ selector: 'lr-use-steps', standalone: true, templateUrl: './use-steps.component.html',
  styleUrl: './use-steps.component.css'})
export class UseStepsComponent { constructor(readonly language: LanguageService) {} }
