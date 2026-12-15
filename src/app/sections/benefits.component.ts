import { Component } from '@angular/core';
import { RevealDirective } from '../directives/reveal.directive';
import { LanguageService } from '../services/language.service';

@Component({
  selector: 'lr-benefits', standalone: true, imports: [RevealDirective],
  templateUrl: './benefits.component.html',
  styleUrl: './benefits.component.css'})
export class BenefitsComponent { constructor(readonly language: LanguageService) {} }
