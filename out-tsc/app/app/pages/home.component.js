import { Component, signal } from '@angular/core';
import { HeroComponent } from '../sections/hero.component';
import { PacksComponent } from '../sections/packs.component';
import { OrderComponent } from '../sections/order.component';
import { GameComponent } from '../sections/game.component';
import { ResultsComponent } from '../sections/results.component';
import { TestimonialsComponent } from '../sections/testimonials.component';
import { RoutineComponent } from '../sections/routine.component';
import { FaqComponent } from '../sections/faq.component';
import * as i0 from "@angular/core";
export class HomeComponent {
    constructor() {
        this.selectedPack = signal('pack-one', ...(ngDevMode ? [{ debugName: "selectedPack" }] : []));
    }
    static { this.ɵfac = function HomeComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || HomeComponent)(); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: HomeComponent, selectors: [["ng-component"]], decls: 51, vars: 1, consts: [[1, "announcement"], ["aria-hidden", "true"], ["dir", "rtl"], [1, "site-header"], ["href", "#top", "aria-label", "La Rosa Bio, accueil", 1, "brand"], [1, "brand-mark"], ["aria-label", "Navigation principale"], ["href", "#packs"], ["href", "#routine"], ["href", "#faq"], ["href", "#commande", 1, "header-cta"], ["id", "top"], [3, "packSelected"], [3, "packId"], [1, "site-footer"], ["href", "#top", 1, "brand", "brand-light"], ["href", "#commande", 1, "mobile-order"]], template: function HomeComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0)(1, "span");
            i0.ɵɵtext(2, "La Rosa Bio");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "i", 1);
            i0.ɵɵtext(4, "\u2733");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "span", 2);
            i0.ɵɵtext(6, "\u0639\u0646\u0627\u064A\u0629 \u0639\u0644\u0649 \u0637\u0628\u064A\u0639\u062A\u0643");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(7, "header", 3)(8, "a", 4)(9, "span", 5);
            i0.ɵɵtext(10, "R");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(11, "span");
            i0.ɵɵtext(12, "la rosa ");
            i0.ɵɵelementStart(13, "b");
            i0.ɵɵtext(14, "bio");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(15, "nav", 6)(16, "a", 7);
            i0.ɵɵtext(17, "Nos packs");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(18, "a", 8);
            i0.ɵɵtext(19, "La routine");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(20, "a", 9);
            i0.ɵɵtext(21, "FAQ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(22, "a", 10);
            i0.ɵɵtext(23, "Commander ");
            i0.ɵɵelementStart(24, "span", 1);
            i0.ɵɵtext(25, "\u2197");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(26, "main", 11);
            i0.ɵɵelement(27, "lr-hero");
            i0.ɵɵelementStart(28, "lr-packs", 12);
            i0.ɵɵlistener("packSelected", function HomeComponent_Template_lr_packs_packSelected_28_listener($event) { return ctx.selectedPack.set($event); });
            i0.ɵɵelementEnd();
            i0.ɵɵelement(29, "lr-order", 13)(30, "lr-game")(31, "lr-results")(32, "lr-testimonials")(33, "lr-routine")(34, "lr-faq");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(35, "footer", 14)(36, "a", 15)(37, "span", 5);
            i0.ɵɵtext(38, "R");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(39, "span");
            i0.ɵɵtext(40, "la rosa ");
            i0.ɵɵelementStart(41, "b");
            i0.ɵɵtext(42, "bio");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(43, "p");
            i0.ɵɵtext(44, "Une routine pens\u00E9e avec douceur.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(45, "span");
            i0.ɵɵtext(46, "\u00A9 La Rosa Bio \u00B7 Tunisie");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(47, "a", 16);
            i0.ɵɵtext(48, "Commander ");
            i0.ɵɵelementStart(49, "span");
            i0.ɵɵtext(50, "\u2197");
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            i0.ɵɵadvance(29);
            i0.ɵɵproperty("packId", ctx.selectedPack());
        } }, dependencies: [HeroComponent, PacksComponent, OrderComponent, GameComponent, ResultsComponent, TestimonialsComponent, RoutineComponent, FaqComponent], encapsulation: 2 }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(HomeComponent, [{
        type: Component,
        args: [{
                standalone: true,
                imports: [HeroComponent, PacksComponent, OrderComponent, GameComponent, ResultsComponent, TestimonialsComponent, RoutineComponent, FaqComponent],
                template: `
    <div class="announcement"><span>La Rosa Bio</span><i aria-hidden="true">✳</i><span dir="rtl">عناية على طبيعتك</span></div>
    <header class="site-header">
      <a class="brand" href="#top" aria-label="La Rosa Bio, accueil"><span class="brand-mark">R</span><span>la rosa <b>bio</b></span></a>
      <nav aria-label="Navigation principale"><a href="#packs">Nos packs</a><a href="#routine">La routine</a><a href="#faq">FAQ</a></nav>
      <a class="header-cta" href="#commande">Commander <span aria-hidden="true">↗</span></a>
    </header>
    <main id="top">
      <lr-hero />
      <lr-packs (packSelected)="selectedPack.set($event)" />
      <lr-order [packId]="selectedPack()" />
      <lr-game />
      <lr-results />
      <lr-testimonials />
      <lr-routine />
      <lr-faq />
    </main>
    <footer class="site-footer"><a class="brand brand-light" href="#top"><span class="brand-mark">R</span><span>la rosa <b>bio</b></span></a><p>Une routine pensée avec douceur.</p><span>© La Rosa Bio · Tunisie</span></footer>
    <a class="mobile-order" href="#commande">Commander <span>↗</span></a>
  `
            }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(HomeComponent, { className: "HomeComponent", filePath: "src/app/pages/home.component.ts", lineNumber: 35 }); })();
//# sourceMappingURL=home.component.js.map