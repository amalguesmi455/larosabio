import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CartItem, CartQuote } from '../models';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class OrderService {
  constructor(private readonly http: HttpClient) {}

  quote(items: CartItem[]): Observable<CartQuote> {
    return this.http.post<CartQuote>('/api/cart/quote', { items });
  }
}
