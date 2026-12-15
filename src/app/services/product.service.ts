import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable, of } from 'rxjs';
import { Product } from '../models';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly defaults: Product[] = [
    { id: '', slug: 'poudre-depilatoire', name: 'Poudre dépilatoire La Rosa Bio', description: '', priceMillimes: null, imagePath: null },
    { id: '', slug: 'pack-decouverte', name: 'Découverte', description: '1 poudre · 1 eau de rose · Rituel essentiel', priceMillimes: 29000, imagePath: '/images/pack-decouverte.jpeg' },
    { id: '', slug: 'pack-duo-surprise', name: 'Duo Surprise', description: '2 poudres · 1 eau de rose · 1 cadeau mystère', priceMillimes: 45000, imagePath: '/images/la-rosa-kit-detail-a.jpg' },
    { id: '', slug: 'pack-signature', name: 'Signature', description: '2 poudres · 2 eaux de rose · 2 cadeaux mystères', priceMillimes: 59000, imagePath: '/images/la-rosa-kit-main.jpg' },
    { id: '', slug: 'pack-prestige-vip', name: 'Prestige VIP', description: 'Tous les cadeaux prévus · Surprise VIP', priceMillimes: 75000, imagePath: '/images/pack-prestige.jpeg' },
    { id: '', slug: 'extra-poudre', name: 'Poudre dépilatoire · supplément', description: '', priceMillimes: 12000, imagePath: '/images/la-rosa-jar.jpeg' },
    { id: '', slug: 'extra-eau-de-rose', name: 'Eau de rose · supplément', description: '', priceMillimes: 8000, imagePath: '/images/campaign-hydrolat.jpg' },
    { id: '', slug: 'extra-musc-tahara', name: 'Musc tahara · supplément', description: '', priceMillimes: 8000, imagePath: null },
    { id: '', slug: 'extra-spatule', name: 'Spatule silicone · supplément', description: '', priceMillimes: 6000, imagePath: null }
  ];

  constructor(private readonly http: HttpClient) {}

  load(): Observable<Product[]> {
    return this.http.get<Product[]>('/api/products').pipe(catchError(() => of(this.defaults)));
  }
}
