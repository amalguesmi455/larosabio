import { Component } from '@angular/core';
import { LanguageService } from '../services/language.service';

@Component({ selector: 'lr-brand-story', standalone: true, templateUrl: './brand-story.component.html',
  styleUrl: './brand-story.component.css'})
export class BrandStoryComponent { constructor(readonly language: LanguageService) {} }
