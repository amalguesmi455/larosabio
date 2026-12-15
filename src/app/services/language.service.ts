import { DOCUMENT } from '@angular/common';
import { Inject, Injectable, signal } from '@angular/core';

export type SiteLanguage = 'fr' | 'en';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  readonly language = signal<SiteLanguage>('fr');

  constructor(@Inject(DOCUMENT) private readonly document: Document) {}

  setLanguage(language: SiteLanguage): void {
    this.language.set(language);
    this.document.documentElement.lang = language === 'en' ? 'en' : 'fr';
    this.document.documentElement.dir = 'ltr';
  }
}
