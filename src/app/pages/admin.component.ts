import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AdminProduct, Order } from '../models';

@Component({
  standalone: true, imports: [CommonModule, FormsModule],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'})
export class AdminComponent {
  readonly token = signal(sessionStorage.getItem('lr-admin-token') ?? '');
  readonly orders = signal<Order[]>([]);
  readonly products = signal<AdminProduct[]>([]);
  readonly busy = signal(false);
  readonly error = signal('');
  readonly notice = signal('');
  readonly view = signal<'orders' | 'products'>('orders');
  password = '';
  newProduct = { name: '', slug: '', description: '', imagePath: '', priceTnd: '' };
  constructor(private readonly http: HttpClient) { if (this.token()) this.loadAll(); }
  login(): void {
    this.busy.set(true); this.error.set('');
    this.http.post<{ token: string }>('/api/admin/login', { password: this.password }).subscribe({
      next: ({ token }) => { this.token.set(token); sessionStorage.setItem('lr-admin-token', token); this.password = ''; this.loadAll(); },
      error: (error: { error?: { message?: string } }) => { this.error.set(error.error?.message ?? 'Connexion impossible.'); this.busy.set(false); }
    });
  }
  loadAll(): void {
    this.busy.set(true); this.error.set('');
    this.http.get<Order[]>('/api/admin/orders', { headers: this.headers() }).subscribe({
      next: (orders) => { this.orders.set(orders); this.loadProducts(); },
      error: (error: { status?: number; error?: { message?: string } }) => this.handleLoadError(error)
    });
  }
  loadOrders(): void { this.loadAll(); }
  private loadProducts(): void {
    this.http.get<AdminProduct[]>('/api/admin/products', { headers: this.headers() }).subscribe({
      next: (products) => { this.products.set(products); this.busy.set(false); },
      error: (error: { status?: number; error?: { message?: string } }) => this.handleLoadError(error)
    });
  }
  updateStatus(order: Order, event: Event): void {
    const status = (event.target as HTMLSelectElement).value;
    this.http.patch<Order>(`/api/admin/orders/${order._id}/status`, { status }, { headers: this.headers() }).subscribe({
      next: (updated) => this.orders.update((orders) => orders.map((item) => item._id === updated._id ? updated : item)),
      error: (error: { error?: { message?: string } }) => this.error.set(error.error?.message ?? 'Modification impossible.')
    });
  }
  priceTnd(price: number | null): string { return price == null ? '' : (price / 1000).toFixed(3); }
  setPrice(product: AdminProduct, value: string): void { product.priceMillimes = value.trim() === '' ? null : Math.round(Number(value) * 1000); }
  saveProduct(product: AdminProduct): void {
    this.error.set(''); this.notice.set('');
    this.http.patch<AdminProduct>(`/api/admin/products/${product._id}`, product, { headers: this.headers() }).subscribe({
      next: (updated) => { this.products.update((items) => items.map((item) => item._id === updated._id ? updated : item)); this.notice.set('Produit enregistré.'); },
      error: (error: { error?: { message?: string } }) => this.error.set(error.error?.message ?? 'Enregistrement impossible.')
    });
  }
  createProduct(): void {
    this.busy.set(true); this.error.set(''); this.notice.set('');
    const priceMillimes = this.newProduct.priceTnd.trim() ? Math.round(Number(this.newProduct.priceTnd) * 1000) : null;
    this.http.post<AdminProduct>('/api/admin/products', { ...this.newProduct, imagePath: this.newProduct.imagePath.trim() || null, priceMillimes }, { headers: this.headers() }).subscribe({
      next: (product) => { this.products.update((items) => [...items, product]); this.newProduct = { name: '', slug: '', description: '', imagePath: '', priceTnd: '' }; this.busy.set(false); this.notice.set('Produit ajouté au catalogue.'); },
      error: (error: { error?: { message?: string } }) => { this.busy.set(false); this.error.set(error.error?.message ?? 'Création impossible.'); }
    });
  }
  logout(): void { this.http.post('/api/admin/logout', {}, { headers: this.headers() }).subscribe({ complete: () => this.clearSession(), error: () => this.clearSession() }); }
  private headers(): HttpHeaders { return new HttpHeaders({ Authorization: `Bearer ${this.token()}` }); }
  private handleLoadError(error: { status?: number; error?: { message?: string } }): void {
    this.busy.set(false); this.error.set(error.error?.message ?? 'Impossible de charger les données.');
    if (error.status === 401) this.clearSession();
  }
  private clearSession(): void { sessionStorage.removeItem('lr-admin-token'); this.token.set(''); this.orders.set([]); this.products.set([]); }
}
