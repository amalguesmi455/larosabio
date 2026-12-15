import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LanguageService } from '../services/language.service';

@Component({ selector: 'lr-newsletter', standalone: true, imports: [FormsModule], templateUrl: './newsletter.component.html',
  styleUrl: './newsletter.component.css'})
export class NewsletterComponent {
  constructor(readonly language: LanguageService) {}
  email = '';
  readonly submitted = signal(false);
  subscribe(): void { if (this.email.trim()) this.submitted.set(true); }
}
