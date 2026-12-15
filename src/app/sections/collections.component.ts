import { Component } from '@angular/core';
import { RevealDirective } from '../directives/reveal.directive';
import { LanguageService } from '../services/language.service';

@Component({ selector: 'lr-collections', standalone: true, imports: [RevealDirective], templateUrl: './collections.component.html',
  styleUrl: './collections.component.css'})
export class CollectionsComponent { constructor(readonly language: LanguageService) {} }
