import { Component } from '@angular/core';
import * as i0 from "@angular/core";
export class TestimonialsComponent {
    static { this.ɵfac = function TestimonialsComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || TestimonialsComponent)(); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: TestimonialsComponent, selectors: [["lr-testimonials"]], decls: 16, vars: 0, consts: [[1, "testimonials-section", "section-pad"], [1, "section-wrap"], [1, "testimonial-title"], [1, "eyebrow"], [1, "testimonial-empty"], [1, "quote-mark"], [1, "empty-signature"]], template: function TestimonialsComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
            i0.ɵɵtext(4, "VOS MOTS");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(5, "h2");
            i0.ɵɵtext(6, "La parole est ");
            i0.ɵɵdomElementStart(7, "em");
            i0.ɵɵtext(8, "\u00E0 vous.");
            i0.ɵɵdomElementEnd()()();
            i0.ɵɵdomElementStart(9, "div", 4)(10, "span", 5);
            i0.ɵɵtext(11, "\u201C");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(12, "p");
            i0.ɵɵtext(13, "Les t\u00E9moignages authentiques de nos clientes seront bient\u00F4t partag\u00E9s ici.");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(14, "span", 6);
            i0.ɵɵtext(15, "LA ROSA BIO");
            i0.ɵɵdomElementEnd()()()();
        } }, encapsulation: 2 }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(TestimonialsComponent, [{
        type: Component,
        args: [{
                selector: 'lr-testimonials', standalone: true,
                template: `
    <section class="testimonials-section section-pad"><div class="section-wrap">
      <div class="testimonial-title"><span class="eyebrow">VOS MOTS</span><h2>La parole est <em>à vous.</em></h2></div>
      <div class="testimonial-empty"><span class="quote-mark">“</span><p>Les témoignages authentiques de nos clientes seront bientôt partagés ici.</p><span class="empty-signature">LA ROSA BIO</span></div>
    </div></section>
  `
            }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(TestimonialsComponent, { className: "TestimonialsComponent", filePath: "src/app/sections/testimonials.component.ts", lineNumber: 12 }); })();
//# sourceMappingURL=testimonials.component.js.map