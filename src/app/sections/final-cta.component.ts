import { Component, input, output } from '@angular/core';
import { Product } from '../models';
import { LanguageService } from '../services/language.service';

@Component({
  selector: 'lr-final-cta',
  standalone: true,
  templateUrl: './final-cta.component.html',
  styleUrl: './final-cta.component.css',
  host: { '[attr.lang]': "language.language()" }
})
export class FinalCtaComponent {
  constructor(readonly language: LanguageService) {}
  readonly products = input<Product[]>([]);
  readonly choose = output<string>();
  readonly packSlugs = ['pack-decouverte', 'pack-duo-surprise', 'pack-signature', 'pack-prestige-vip'];
  pack(slug: string): Product | undefined { return this.products().find((product) => product.slug === slug); }
  packName(product: Product): string {
    if (this.language.language() === 'fr') return product.name;
    return ({ 'pack-decouverte': 'Discovery', 'pack-duo-surprise': 'Surprise Duo', 'pack-signature': 'Signature', 'pack-prestige-vip': 'Prestige VIP' } as Record<string, string>)[product.slug] ?? product.name;
  }
  formatPrice(product: Product | undefined): string { return product?.priceMillimes == null ? 'Prix à confirmer' : `${(product.priceMillimes / 1000).toFixed(3).replace(/\.?0+$/, '')} DT`; }
  packLabel(slug: string, fallbackName: string, fallbackPrice: number): string {
    const product = this.pack(slug);
    const names: Record<string, string> = { Découverte: 'Discovery', Duo: 'Duo' };
    const name = product ? this.packName(product) : (this.language.language() === 'en' ? names[fallbackName] ?? fallbackName : fallbackName);
    const price = product?.priceMillimes == null ? `${fallbackPrice} DT` : this.formatPrice(product);
    return `${name} ${price}`;
  }
  choosePack(slug: string): void { const id = this.pack(slug)?.id; if (id) this.choose.emit(id); }
  chooseDefault(): void { this.choosePack('pack-prestige-vip'); }
  countdownDays(): number { return Math.max(0, Math.ceil((new Date('2027-01-15T23:59:59').getTime() - Date.now()) / 86400000)); }
}
