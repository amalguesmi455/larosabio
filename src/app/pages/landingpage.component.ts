import { AfterViewInit, Component, computed, ElementRef, HostListener, OnDestroy, signal } from '@angular/core';
import { CartItem, CartQuote, Product } from '../models';
import { ProductService } from '../services/product.service';
import { OrderService } from '../services/order.service';
import { LanguageService } from '../services/language.service';
import { NavbarComponent } from '../sections/navbar.component';
import { HeroComponent } from '../sections/hero.component';
import { ProductShowcaseComponent } from '../sections/product-showcase.component';
import { OffersComponent } from '../sections/offers.component';
import { BrandStoryComponent } from '../sections/brand-story.component';
import { UseStepsComponent } from '../sections/use-steps.component';
import { CartDrawerComponent } from '../sections/cart-drawer.component';
import { TestimonialsComponent } from '../sections/testimonials.component';
import { FaqComponent } from '../sections/faq.component';
import { FooterComponent } from '../sections/footer.component';
import { CampaignComponent } from '../sections/campaign.component';
import { TrustBarComponent } from '../sections/trust-bar.component';
import { ProblemSectionComponent } from '../sections/problem-section.component';
import { ResultsComponent } from '../sections/results.component';
import { NewsletterComponent } from '../sections/newsletter.component';
import { IngredientNotesComponent } from '../sections/ingredient-notes.component';
import { FinalCtaComponent } from '../sections/final-cta.component';

@Component({
  standalone: true,
  imports: [NavbarComponent, HeroComponent, OffersComponent, ProductShowcaseComponent, BrandStoryComponent, UseStepsComponent, CartDrawerComponent, TestimonialsComponent, FaqComponent, FooterComponent, CampaignComponent, TrustBarComponent, ProblemSectionComponent, ResultsComponent, NewsletterComponent, IngredientNotesComponent, FinalCtaComponent],
  templateUrl: './landingpage.component.html',
  styleUrl: './landingpage.component.css'})
export class LandingPageComponent implements AfterViewInit, OnDestroy {
  readonly products = signal<Product[]>([]);
  readonly cart = signal<CartItem[]>([]);
  readonly cartOpen = signal(false);
  readonly quote = signal<CartQuote | null>(null);
  readonly quoteError = signal('');
  readonly showBar = signal(false);
  readonly cartCount = computed(() => this.cart().reduce((total, item) => total + item.quantity, 0));
  private quoteRevision = 0;
  private scrollContext?: { revert: () => void };
  private revealObserver?: IntersectionObserver;
  private destroyed = false;
  constructor(readonly language: LanguageService, private readonly orderService: OrderService, productService: ProductService, private readonly host: ElementRef<HTMLElement>) {
    productService.load().subscribe((items) => this.products.set(items));
  }
  ngAfterViewInit(): void {
    this.revealObserver = new IntersectionObserver((entries, observer) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('in'); observer.unobserve(entry.target); } }), { threshold: .15 });
    this.host.nativeElement.querySelectorAll<HTMLElement>('.rv').forEach((item, index) => { item.style.transitionDelay = `${(index % 4) * 70}ms`; this.revealObserver?.observe(item); });
    void this.initScrollMotion();
  }
  ngOnDestroy(): void { this.destroyed = true; this.scrollContext?.revert(); this.revealObserver?.disconnect(); }
  @HostListener('window:scroll') onScroll(): void { this.showBar.set(window.scrollY > 520); }
  addToCart(entry: CartItem): void {
    this.cart.update((items) => {
      const current = items.find((item) => item.productId === entry.productId);
      if (!current) return [...items, entry];
      return items.map((item) => item.productId === entry.productId ? { ...item, quantity: Math.min(5, item.quantity + entry.quantity) } : item);
    });
    this.cartOpen.set(true);
    this.refreshQuote();
  }
  choosePack(productId: string): void { this.cart.set([{ productId, quantity: 1 }]); this.cartOpen.set(true); this.refreshQuote(); }
  choosePreferredPack(): void { const product = this.products().find((item) => item.slug === 'pack-prestige-vip'); if (product?.id) this.choosePack(product.id); else document.getElementById('packs')?.scrollIntoView({ behavior: 'smooth' }); }
  preferredPrice(): string { const price = this.products().find((item) => item.slug === 'pack-prestige-vip')?.priceMillimes; return price == null ? '75 DT' : `${(price / 1000).toFixed(3).replace(/\.?0+$/, '')} DT`; }
  replaceCart(items: CartItem[]): void { this.cart.set(items); this.refreshQuote(); }
  setQuantity(entry: CartItem): void { if (entry.quantity < 1) return this.removeFromCart(entry.productId); this.cart.update((items) => items.map((item) => item.productId === entry.productId ? { ...item, quantity: Math.min(5, entry.quantity) } : item)); this.refreshQuote(); }
  removeFromCart(productId: string): void { this.cart.update((items) => items.filter((item) => item.productId !== productId)); this.refreshQuote(); }
  clearCart(): void { this.quoteRevision++; this.cart.set([]); this.quote.set(null); this.quoteError.set(''); }
  continueShopping(): void { this.cartOpen.set(false); document.getElementById('packs')?.scrollIntoView({ behavior: 'smooth' }); }
  goToCheckout(): void { this.cartOpen.set(true); setTimeout(() => document.querySelector('.drawer-order')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40); }
  private refreshQuote(): void {
    const revision = ++this.quoteRevision;
    if (!this.cart().length) { this.quote.set(null); this.quoteError.set(''); return; }
    this.quote.set(null); this.quoteError.set(this.language.language() === 'en' ? 'Calculating your cart…' : 'Calcul du panier…');
    this.orderService.quote(this.cart()).subscribe({
      next: (quote) => { if (revision !== this.quoteRevision) return; this.quote.set(quote); this.quoteError.set(''); },
      error: (error: { error?: { message?: string } }) => { if (revision === this.quoteRevision) this.quoteError.set(this.language.language() === 'en' ? 'The total will be confirmed by phone.' : (error.error?.message ?? 'Le total sera confirmé par téléphone.')); }
    });
  }
  private async initScrollMotion(): Promise<void> {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(min-width: 761px)').matches) return;
    const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
    if (this.destroyed) return;
    gsap.registerPlugin(ScrollTrigger);
    this.scrollContext = gsap.context(() => {
      gsap.fromTo('.hero2 .hv > img', { scale: 1 }, { scale: 1.06, ease: 'none', scrollTrigger: { trigger: '.hero2', start: 'top top', end: 'bottom top', scrub: .8 } });
      gsap.fromTo('.story .pair .pi img', { scale: 1.08 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '#histoire', start: 'top bottom', end: 'bottom top', scrub: .7 } });
      gsap.from('.feat', { y: 20, autoAlpha: 0, duration: .65, stagger: .12, ease: 'power2.out', scrollTrigger: { trigger: '#packs', start: 'top 82%', once: true } });
    }, this.host.nativeElement);
  }
}
