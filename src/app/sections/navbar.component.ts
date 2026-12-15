import { Component, HostListener, input, output, signal } from '@angular/core';
import { LanguageService, SiteLanguage } from '../services/language.service';

@Component({ selector: 'lr-navbar', standalone: true, templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'})
export class NavbarComponent {
  constructor(readonly language: LanguageService) {}
  readonly cartCount = input(0);
  readonly cartOpen = output<void>();
  readonly menuOpen = signal(false);
  readonly langOpen = signal(false);
  readonly scrolled = signal(false);
  readonly progress = signal(0);
  readonly activeSection = signal('');
  private dark = false;
  setLanguage(value: SiteLanguage): void { this.language.setLanguage(value); this.langOpen.set(false); }
  toggleLanguageMenu(): void { this.langOpen.update((open) => !open); }
  toggleMenu(): void { this.menuOpen.update((open) => !open); }
  toggleTheme(): void { this.dark = !this.dark; document.documentElement.dataset['theme'] = this.dark ? 'dark' : 'light'; }
  @HostListener('window:scroll') onScroll(): void {
    this.scrolled.set(window.scrollY > 30);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    this.progress.set(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    const ids = ['packs', 'rituel', 'resultats', 'avis', 'histoire'];
    const active = ids.find((id) => { const section = document.getElementById(id)?.getBoundingClientRect(); return section && section.top <= window.innerHeight * .55 && section.bottom >= window.innerHeight * .45; });
    if (active) this.activeSection.set(active);
  }
}
