import { Component } from '@angular/core';
import { LanguageService } from '../services/language.service';

@Component({ selector: 'lr-testimonials', standalone: true, templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.css'})
export class TestimonialsComponent { constructor(readonly language: LanguageService) {} }
