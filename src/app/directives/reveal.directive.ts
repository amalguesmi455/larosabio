import { Directive, ElementRef, OnDestroy, OnInit, Renderer2 } from '@angular/core';

@Directive({ selector: '[lrReveal]', standalone: true })
export class RevealDirective implements OnInit, OnDestroy {
  private observer?: IntersectionObserver;
  constructor(private readonly element: ElementRef<HTMLElement>, private readonly renderer: Renderer2) {}
  ngOnInit(): void {
    this.renderer.addClass(this.element.nativeElement, 'reveal-on-scroll');
    if (typeof IntersectionObserver === 'undefined' || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.renderer.addClass(this.element.nativeElement, 'is-visible');
      return;
    }
    this.observer = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting) {
        this.renderer.addClass(this.element.nativeElement, 'is-visible');
        this.observer?.disconnect();
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });
    this.observer.observe(this.element.nativeElement);
  }
  ngOnDestroy(): void { this.observer?.disconnect(); }
}
