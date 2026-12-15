import { computed, Component, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CartItem, CartQuote, Product } from '../models';
import { LanguageService } from '../services/language.service';

@Component({ selector: 'lr-order', standalone: true, imports: [FormsModule], templateUrl: './order.component.html',
  styleUrl: './order.component.css'})
export class OrderComponent {
  constructor(readonly language: LanguageService, private readonly http: HttpClient) {}
  readonly items = input<CartItem[]>([]);
  readonly products = input<Product[]>([]);
  readonly quote = input<CartQuote | null>(null);
  readonly quoteError = input('');
  readonly itemsChange = output<CartItem[]>();
  readonly orderSuccess = output<void>();
  readonly close = output<void>();
  readonly sending = signal(false);
  readonly error = signal(false);
  readonly message = signal('');
  readonly form = { fullName: '', phone: '', city: '', address: '' };
  readonly addonProducts = computed(() => this.products().filter((item) => item.slug.startsWith('extra-')));
  private readonly packSlugs = ['pack-decouverte', 'pack-duo-surprise', 'pack-signature', 'pack-prestige-vip'];
  selectedPack(): Product | undefined { return this.products().find((product) => this.packSlugs.includes(product.slug) && this.items().some((item) => item.productId === product.id)); }
  packName(pack: Product): string { return this.language.language() === 'en' ? ({ 'pack-decouverte': 'Discovery', 'pack-duo-surprise': 'Surprise Duo', 'pack-signature': 'Signature', 'pack-prestige-vip': 'Prestige VIP' } as Record<string, string>)[pack.slug] ?? pack.name : pack.name; }
  extraName(product: Product): string { return this.language.language() === 'en' ? ({ 'extra-poudre': 'Depilatory powder', 'extra-eau-de-rose': 'Rose water', 'extra-musc-tahara': 'Musk', 'extra-spatule': 'Silicone spatula' } as Record<string, string>)[product.slug] ?? product.name : product.name.replace(' · supplément', ''); }
  gifts(): string[] { switch (this.selectedPack()?.slug) { case 'pack-duo-surprise': return ['1 cadeau mystère', 'Participation au jeu de l’or']; case 'pack-signature': return ['Bijou', 'Miroir + spatule', 'Participation au jeu de l’or']; case 'pack-prestige-vip': return ['Cadeaux du coffret', 'Surprise VIP', 'Participation au jeu de l’or']; default: return ['Rituel essentiel']; } }
  quantity(productId: string): number { return this.items().find((item) => item.productId === productId)?.quantity ?? 0; }
  changeExtra(product: Product, delta: number): void {
    if (!product.id) return;
    const extras = this.items().filter((item) => this.addonProducts().some((addon) => addon.id === item.productId));
    const current = extras.find((item) => item.productId === product.id)?.quantity ?? 0;
    const next = Math.max(0, Math.min(3, current + delta));
    const updated = extras.filter((item) => item.productId !== product.id);
    if (next) updated.push({ productId: product.id, quantity: next });
    const pack = this.selectedPack();
    this.itemsChange.emit([...(pack?.id ? [{ productId: pack.id, quantity: 1 }] : []), ...updated]);
  }
  price(value: number | null): string { return value == null ? (this.language.language() === 'en' ? 'To confirm' : 'À confirmer') : (value / 1000).toFixed(3); }
  formatPrice(value: number | null): string { return value == null ? (this.language.language() === 'en' ? 'To confirm' : 'À confirmer') : `${(value / 1000).toFixed(3)} DT`; }
  amountLabel(value: number | null): string { return value == null ? (this.language.language() === 'en' ? 'Calculating…' : 'En calcul…') : this.formatPrice(value); }
  totalLabel(): string { return this.quote() ? this.formatPrice(this.quote()!.total) : (this.language.language() === 'en' ? 'Total pending' : 'Total en attente'); }
  submit(): void {
    if (!this.selectedPack()) { this.error.set(true); this.message.set(this.language.language() === 'en' ? 'Choose an offer before ordering.' : 'Choisissez un pack avant de commander.'); return; }
    const sentAt = Number(localStorage.getItem('lr-order-sent-at') ?? 0);
    if (Date.now() - sentAt < 30_000) { this.error.set(true); this.message.set(this.language.language() === 'en' ? 'Please wait before submitting another order.' : 'Veuillez patienter avant de renvoyer une commande.'); return; }
    this.sending.set(true); this.error.set(false); this.message.set('');
    this.http.post<{ message: string }>('/api/orders', { ...this.form, items: this.items() }).subscribe({
      next: (response) => { localStorage.setItem('lr-order-sent-at', String(Date.now())); this.message.set(this.language.language() === 'en' ? 'Your order was received. Our team will call to confirm.' : response.message); this.form.fullName = ''; this.form.phone = ''; this.form.city = ''; this.form.address = ''; this.sending.set(false); this.orderSuccess.emit(); },
      error: (error: { error?: { message?: string } }) => { this.error.set(true); this.message.set(this.language.language() === 'en' ? 'We could not send your order. Please try again.' : (error.error?.message ?? 'Envoi impossible. Réessayez dans un instant.')); this.sending.set(false); }
    });
  }
}
