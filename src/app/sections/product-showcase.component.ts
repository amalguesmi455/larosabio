import { Component, ElementRef, input, output } from '@angular/core';
import { Product } from '../models';
import { LanguageService } from '../services/language.service';

@Component({ selector: 'lr-product-showcase', standalone: true, templateUrl: './product-showcase.component.html',
  styleUrl: './product-showcase.component.css'})
export class ProductShowcaseComponent {
  constructor(readonly language: LanguageService, private readonly host: ElementRef<HTMLElement>) {}
  readonly products = input<Product[]>([]);
  readonly addToCart = output<{ productId: string; quantity: number }>();
  private readonly displayOrder = ['pack-decouverte', 'pack-duo-surprise', 'pack-signature', 'pack-prestige-vip', 'poudre-depilatoire', 'extra-eau-de-rose'];
  displayProducts(): Product[] { const products = this.products(); return this.displayOrder.map((slug) => products.find((item) => item.slug === slug)).filter((item): item is Product => !!item); }
  productImage(slug: string): string {
    const images: Record<string, string> = { 'pack-decouverte': 'decouv', 'pack-duo-surprise': 'pedestal', 'pack-signature': 'jars', 'pack-prestige-vip': 'prestige', 'poudre-depilatoire': 'powd', 'extra-eau-de-rose': 'hydro' };
    return `/images/maquette-${images[slug] ?? 'jar'}.jpg`;
  }
  productName(item: Product): string {
    const defaults: Record<string, string> = { 'pack-decouverte': 'Découverte', 'pack-duo-surprise': 'Duo Surprise', 'pack-signature': 'Signature', 'pack-prestige-vip': 'Prestige VIP', 'poudre-depilatoire': 'Poudre dépilatoire La Rosa Bio', 'extra-eau-de-rose': 'Eau de rose · supplément' };
    const fr: Record<string, string> = { 'pack-decouverte': 'Pack Découverte', 'pack-duo-surprise': 'Pack Duo Surprise', 'pack-signature': 'Pack Signature', 'pack-prestige-vip': 'Pack Prestige VIP', 'poudre-depilatoire': 'Poudre épilatoire 60 g', 'extra-eau-de-rose': 'Hydrolat de rose 100 ml' };
    const en: Record<string, string> = { 'pack-decouverte': 'Discovery set', 'pack-duo-surprise': 'Surprise Duo set', 'pack-signature': 'Signature set', 'pack-prestige-vip': 'Prestige VIP set', 'poudre-depilatoire': 'Depilatory powder 60 g', 'extra-eau-de-rose': 'Rose water 100 ml' };
    if (item.name === defaults[item.slug]) return (this.language.language() === 'en' ? en : fr)[item.slug] ?? item.name;
    return item.name;
  }
  productDescription(item: Product): string { return item.description || (item.slug === 'extra-eau-de-rose' ? (this.language.language() === 'en' ? 'Beauty elixir · after hair removal' : 'Élixir de beauté · après-épilation') : (this.language.language() === 'en' ? 'Softness · Care · Femininity' : 'Douceur · Propreté · Féminité')); }
  formatPrice(price: number | null): string { return price == null ? (this.language.language() === 'en' ? 'To confirm' : 'À confirmer') : `${(price / 1000).toFixed(3).replace(/\.?0+$/, '')} DT`; }
  oldPrice(slug: string): string { return ({ 'pack-duo-surprise': '58 DT', 'pack-signature': '87 DT', 'pack-prestige-vip': '116 DT' } as Record<string, string>)[slug] ?? ''; }
  addProduct(item: Product): void { if (item.id && item.priceMillimes != null) this.addToCart.emit({ productId: item.id, quantity: 1 }); }
  scrollProducts(direction: -1 | 1): void { this.host.nativeElement.querySelector('.car')?.scrollBy({ left: direction * 300, behavior: 'smooth' }); }
}
