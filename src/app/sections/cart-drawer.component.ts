import { Component, effect, HostListener, input, output } from '@angular/core';
import { CartItem, CartQuote, Product } from '../models';
import { LanguageService } from '../services/language.service';
import { OrderComponent } from './order.component';

@Component({ selector: 'lr-cart-drawer', standalone: true, imports: [OrderComponent], templateUrl: './cart-drawer.component.html',
  styleUrl: './cart-drawer.component.css'})
export class CartDrawerComponent {
  constructor(readonly language: LanguageService) { effect(() => { if (typeof document !== 'undefined') document.body.style.overflow = this.open() ? 'hidden' : ''; }); }
  readonly open = input(false);
  readonly items = input<CartItem[]>([]);
  readonly products = input<Product[]>([]);
  readonly quote = input<CartQuote | null>(null);
  readonly quoteError = input('');
  readonly close = output<void>();
  readonly continue = output<void>();
  readonly checkout = output<void>();
  readonly itemsChange = output<CartItem[]>();
  readonly orderSuccess = output<void>();
  readonly quantityChange = output<CartItem>();
  readonly remove = output<string>();
  @HostListener('document:keydown.escape') onEscape(): void { if (this.open()) this.close.emit(); }
  itemCount(): number { return this.items().reduce((total, item) => total + item.quantity, 0); }
  private product(id: string): Product | undefined { return this.products().find((item) => item.id === id); }
  productName(id: string): string { const product = this.product(id); if (!product) return 'Produit La Rosa Bio'; if (this.language.language() === 'fr') return product.name; return ({ 'pack-decouverte': 'Discovery set', 'pack-duo-surprise': 'Surprise Duo set', 'pack-signature': 'Signature set', 'pack-prestige-vip': 'Prestige VIP set', 'poudre-depilatoire': 'Depilatory powder', 'extra-eau-de-rose': 'Rose water' } as Record<string, string>)[product.slug] ?? product.name; }
  productImage(id: string): string { const slug = this.product(id)?.slug; const key: Record<string, string> = { 'pack-decouverte': 'decouv', 'pack-duo-surprise': 'pedestal', 'pack-signature': 'jars', 'pack-prestige-vip': 'prestige', 'poudre-depilatoire': 'powd', 'extra-eau-de-rose': 'hydro' }; return `/images/maquette-${key[slug ?? ''] ?? 'jar'}.jpg`; }
  linePrice(id: string): string { const line = this.quote()?.items.find((item) => item.productId === id); return line ? `${(line.lineTotal / 1000).toFixed(3)} DT` : (this.language.language() === 'en' ? 'Calculating…' : 'En calcul…'); }
}
