import { Component, input, output } from '@angular/core';
import { CartItem, Product } from '../models';
import { LanguageService } from '../services/language.service';

@Component({ selector: 'lr-hero', standalone: true, templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'})
export class HeroComponent {
  constructor(readonly language: LanguageService) {}
  readonly products = input<Product[]>([]);
  readonly addToCart = output<CartItem>();
  discovery(): Product | undefined { return this.products().find((item) => item.slug === 'pack-decouverte'); }
  price(): string { const value = this.discovery()?.priceMillimes; return value == null ? '29 DT' : `${(value / 1000).toFixed(3).replace(/\.?0+$/, '')} DT`; }
  addDiscovery(): void { const id = this.discovery()?.id; if (id) this.addToCart.emit({ productId: id, quantity: 1 }); }
}
