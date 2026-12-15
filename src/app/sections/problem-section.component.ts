import { Component } from '@angular/core';
import { LanguageService } from '../services/language.service';

@Component({
  selector: 'lr-problem-section',
  standalone: true,
  templateUrl: './problem-section.component.html',
  styleUrl: './problem-section.component.css',
  host: { '[attr.lang]': "language.language()" }
})
export class ProblemSectionComponent { constructor(readonly language: LanguageService) {} }
