import { Component } from '@angular/core';
import * as i0 from "@angular/core";
const _forTrack0 = ($index, $item) => $item.question;
function FaqComponent_For_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElementStart(0, "details", 6)(1, "summary")(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(4, "b", 7);
    i0.ɵɵtext(5, "+");
    i0.ɵɵdomElementEnd()();
    i0.ɵɵdomElementStart(6, "p");
    i0.ɵɵtext(7);
    i0.ɵɵdomElementEnd()();
} if (rf & 2) {
    const item_r1 = ctx.$implicit;
    const ɵ$index_29_r2 = ctx.$index;
    i0.ɵɵdomProperty("open", ɵ$index_29_r2 === 0);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(item_r1.question);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(item_r1.answer);
} }
export class FaqComponent {
    constructor() {
        this.items = [
            { question: 'Comment choisir mon pack ?', answer: 'Comparez les formats proposés et sélectionnez celui qui correspond à votre choix.' },
            { question: 'Comment passer commande ?', answer: 'Remplissez le formulaire de commande. Les détails seront confirmés avec vous.' },
            { question: 'Comment utiliser le produit ?', answer: 'Suivez les indications inscrites sur l’emballage du produit.' },
            { question: 'Où sont disponibles les informations produit ?', answer: 'Retrouvez les informations et précautions d’emploi sur l’emballage.' }
        ];
    }
    static { this.ɵfac = function FaqComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || FaqComponent)(); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: FaqComponent, selectors: [["lr-faq"]], decls: 19, vars: 0, consts: [["id", "faq", 1, "faq-section", "section-pad"], [1, "section-wrap", "faq-layout"], [1, "faq-intro"], [1, "eyebrow"], ["href", "#commande", 1, "text-link"], [1, "faq-list"], [1, "faq-item", 3, "open"], ["aria-hidden", "true"]], template: function FaqComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
            i0.ɵɵtext(4, "BESOIN D\u2019AIDE\u00A0?");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(5, "h2");
            i0.ɵɵtext(6, "Questions");
            i0.ɵɵdomElement(7, "br");
            i0.ɵɵdomElementStart(8, "em");
            i0.ɵɵtext(9, "fr\u00E9quentes.");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(10, "p");
            i0.ɵɵtext(11, "Une question ? Nous sommes l\u00E0 pour vous aider.");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(12, "a", 4);
            i0.ɵɵtext(13, "Nous contacter ");
            i0.ɵɵdomElementStart(14, "span");
            i0.ɵɵtext(15, "\u2197");
            i0.ɵɵdomElementEnd()()();
            i0.ɵɵdomElementStart(16, "div", 5);
            i0.ɵɵrepeaterCreate(17, FaqComponent_For_18_Template, 8, 3, "details", 6, _forTrack0);
            i0.ɵɵdomElementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(17);
            i0.ɵɵrepeater(ctx.items);
        } }, encapsulation: 2 }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(FaqComponent, [{
        type: Component,
        args: [{
                selector: 'lr-faq', standalone: true,
                template: `
    <section class="faq-section section-pad" id="faq"><div class="section-wrap faq-layout">
      <div class="faq-intro"><span class="eyebrow">BESOIN D’AIDE&nbsp;?</span><h2>Questions<br><em>fréquentes.</em></h2><p>Une question ? Nous sommes là pour vous aider.</p><a class="text-link" href="#commande">Nous contacter <span>↗</span></a></div>
      <div class="faq-list">
        @for (item of items; track item.question; let i = $index) {
          <details class="faq-item" [open]="i === 0"><summary><span>{{ item.question }}</span><b aria-hidden="true">+</b></summary><p>{{ item.answer }}</p></details>
        }
      </div>
    </div></section>
  `
            }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(FaqComponent, { className: "FaqComponent", filePath: "src/app/sections/faq.component.ts", lineNumber: 16 }); })();
//# sourceMappingURL=faq.component.js.map