import { Component, input, output } from '@angular/core';
import { Product } from '../models';
import { LanguageService } from '../services/language.service';

interface PackCard {
  slug: string;
  name: string;
  image: string;
  lines: string[];
  price: number;
  oldPrice?: number;
  badge?: string;
}

@Component({ selector: 'lr-offers', standalone: true, templateUrl: './offers.component.html',
  styleUrl: './offers.component.css'})
export class OffersComponent {
  readonly products = input<Product[]>([]);
  readonly choose = output<string>();
  readonly packs: PackCard[] = [
    { slug: 'pack-decouverte', name: 'Découverte', image: 'decouv', lines: ['1 poudre épilatoire', '1 hydrolat de rose', 'Écrin rose'], price: 29 },
    { slug: 'pack-duo-surprise', name: 'Duo Surprise', image: 'pedestal', lines: ['2 poudres, 1 hydrolat', '1 cadeau', 'Jeu de l’Or inclus'], price: 45, oldPrice: 58 },
    { slug: 'pack-signature', name: 'Signature', image: 'jars', lines: ['3 poudres, 2 hydrolats', '2 cadeaux', 'Jeu de l’Or inclus'], price: 59, oldPrice: 87, badge: 'Le plus populaire' },
    { slug: 'pack-prestige-vip', name: 'Prestige VIP', image: 'prestige', lines: ['4 poudres, 2 hydrolats', 'Tous les cadeaux', 'Jeu de l’Or inclus'], price: 75, oldPrice: 116, badge: 'Le plus complet' }
  ];
  constructor(readonly language: LanguageService) {}
  product(slug: string): Product | undefined { return this.products().find((item) => item.slug === slug); }
  price(slug: string, fallback: number): string { const value = this.product(slug)?.priceMillimes; return value == null ? `${fallback} DT` : `${(value / 1000).toFixed(3).replace(/\.?0+$/, '')} DT`; }
  englishName(slug: string): string { return ({ 'pack-decouverte': 'Discovery', 'pack-duo-surprise': 'Surprise Duo', 'pack-signature': 'Signature', 'pack-prestige-vip': 'Prestige VIP' } as Record<string, string>)[slug] ?? slug; }
  englishLine(line: string): string { return ({ '1 poudre épilatoire': '1 depilatory powder', '1 hydrolat de rose': '1 rose water', 'Écrin rose': 'Rose gift box', '2 poudres, 1 hydrolat': '2 powders, 1 rose water', '1 cadeau': '1 gift', 'Jeu de l’Or inclus': 'Gold game included', '3 poudres, 2 hydrolats': '3 powders, 2 rose waters', '2 cadeaux': '2 gifts', '4 poudres, 2 hydrolats': '4 powders, 2 rose waters', 'Tous les cadeaux': 'All gifts' } as Record<string, string>)[line] ?? line; }
  choosePack(slug: string): void { const id = this.product(slug)?.id; if (id) this.choose.emit(id); }
}
