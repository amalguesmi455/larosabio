import { Component } from '@angular/core';
import { LanguageService } from '../services/language.service';

@Component({
  selector: 'lr-trust-bar',
  standalone: true,
  templateUrl: './trust-bar.component.html',
  styleUrl: './trust-bar.component.css',
  host: { '[attr.lang]': "language.language()" }
})
export class TrustBarComponent { constructor(readonly language: LanguageService) {} }
