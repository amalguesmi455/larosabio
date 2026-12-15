import { Component, output } from '@angular/core';
import * as i0 from "@angular/core";
const _forTrack0 = ($index, $item) => $item.id;
function PacksComponent_For_13_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElementStart(0, "span", 8);
    i0.ɵɵtext(1, "LE PLUS CHOISI");
    i0.ɵɵdomElementEnd();
} }
function PacksComponent_For_13_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵdomElementStart(0, "article", 7);
    i0.ɵɵconditionalCreate(1, PacksComponent_For_13_Conditional_1_Template, 2, 0, "span", 8);
    i0.ɵɵdomElementStart(2, "div", 9)(3, "span");
    i0.ɵɵtext(4, "la rosa");
    i0.ɵɵdomElement(5, "br");
    i0.ɵɵdomElementStart(6, "b");
    i0.ɵɵtext(7, "BIO");
    i0.ɵɵdomElementEnd()();
    i0.ɵɵdomElementStart(8, "i");
    i0.ɵɵtext(9, "\u273F");
    i0.ɵɵdomElementEnd()();
    i0.ɵɵdomElementStart(10, "p", 10);
    i0.ɵɵtext(11);
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(12, "h3");
    i0.ɵɵtext(13);
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(14, "p", 11);
    i0.ɵɵtext(15);
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(16, "div", 12)(17, "span");
    i0.ɵɵtext(18);
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(19, "small");
    i0.ɵɵtext(20, "DT");
    i0.ɵɵdomElementEnd()();
    i0.ɵɵdomElementStart(21, "button", 13);
    i0.ɵɵdomListener("click", function PacksComponent_For_13_Template_button_click_21_listener() { const pack_r2 = i0.ɵɵrestoreView(_r1).$implicit; const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.choose(pack_r2)); });
    i0.ɵɵtext(22, "Choisir ce pack ");
    i0.ɵɵdomElementStart(23, "span");
    i0.ɵɵtext(24, "\u2197");
    i0.ɵɵdomElementEnd()()();
} if (rf & 2) {
    const pack_r2 = ctx.$implicit;
    i0.ɵɵclassProp("pack-featured", pack_r2.featured);
    i0.ɵɵadvance();
    i0.ɵɵconditional(pack_r2.featured ? 1 : -1);
    i0.ɵɵadvance(10);
    i0.ɵɵtextInterpolate(pack_r2.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(pack_r2.quantity);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(pack_r2.note);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(pack_r2.price);
    i0.ɵɵadvance(3);
    i0.ɵɵclassProp("button-dark", pack_r2.featured)("button-outline", !pack_r2.featured);
} }
export class PacksComponent {
    constructor() {
        this.packSelected = output();
        this.packs = [
            { id: 'pack-one', name: 'PACK 01', quantity: '[X]', price: '[X]', note: 'Votre premier rituel' },
            { id: 'pack-two', name: 'PACK 02', quantity: '[X]', price: '[X]', note: 'Pour votre routine', featured: true },
            { id: 'pack-three', name: 'PACK 03', quantity: '[X]', price: '[X]', note: 'Votre format préféré' }
        ];
    }
    choose(pack) { this.packSelected.emit(pack.id); document.getElementById('commande')?.scrollIntoView({ behavior: 'smooth' }); }
    static { this.ɵfac = function PacksComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || PacksComponent)(); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: PacksComponent, selectors: [["lr-packs"]], outputs: { packSelected: "packSelected" }, decls: 16, vars: 0, consts: [["id", "packs", 1, "packs-section", "section-pad"], [1, "section-wrap"], [1, "section-heading", "centered"], [1, "eyebrow"], [1, "pack-grid"], [1, "pack-card", 3, "pack-featured"], [1, "pack-footnote"], [1, "pack-card"], [1, "pack-tag"], [1, "mini-pack-art"], [1, "pack-index"], [1, "pack-note"], [1, "pack-price"], [1, "button", 3, "click"]], template: function PacksComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
            i0.ɵɵtext(4, "TROUVEZ VOTRE FORMAT");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(5, "h2");
            i0.ɵɵtext(6, "Le rituel qui vous ");
            i0.ɵɵdomElementStart(7, "em");
            i0.ɵɵtext(8, "ressemble.");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(9, "p");
            i0.ɵɵtext(10, "Choisissez votre pack pr\u00E9f\u00E9r\u00E9.");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(11, "div", 4);
            i0.ɵɵrepeaterCreate(12, PacksComponent_For_13_Template, 25, 11, "article", 5, _forTrack0);
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(14, "p", 6);
            i0.ɵɵtext(15, "Les formats et tarifs seront affich\u00E9s ici.");
            i0.ɵɵdomElementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(12);
            i0.ɵɵrepeater(ctx.packs);
        } }, encapsulation: 2 }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(PacksComponent, [{
        type: Component,
        args: [{
                selector: 'lr-packs', standalone: true,
                template: `
    <section class="packs-section section-pad" id="packs">
      <div class="section-wrap">
        <div class="section-heading centered"><span class="eyebrow">TROUVEZ VOTRE FORMAT</span><h2>Le rituel qui vous <em>ressemble.</em></h2><p>Choisissez votre pack préféré.</p></div>
        <div class="pack-grid">
          @for (pack of packs; track pack.id) {
            <article class="pack-card" [class.pack-featured]="pack.featured">
              @if (pack.featured) { <span class="pack-tag">LE PLUS CHOISI</span> }
              <div class="mini-pack-art"><span>la rosa<br><b>BIO</b></span><i>✿</i></div>
              <p class="pack-index">{{ pack.name }}</p><h3>{{ pack.quantity }}</h3>
              <p class="pack-note">{{ pack.note }}</p>
              <div class="pack-price"><span>{{ pack.price }}</span><small>DT</small></div>
              <button class="button" [class.button-dark]="pack.featured" [class.button-outline]="!pack.featured" (click)="choose(pack)">Choisir ce pack <span>↗</span></button>
            </article>
          }
        </div>
        <p class="pack-footnote">Les formats et tarifs seront affichés ici.</p>
      </div>
    </section>
  `
            }]
    }], null, { packSelected: [{ type: i0.Output, args: ["packSelected"] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(PacksComponent, { className: "PacksComponent", filePath: "src/app/sections/packs.component.ts", lineNumber: 27 }); })();
//# sourceMappingURL=packs.component.js.map