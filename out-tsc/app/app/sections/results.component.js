import { Component } from '@angular/core';
import * as i0 from "@angular/core";
export class ResultsComponent {
    static { this.ɵfac = function ResultsComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ResultsComponent)(); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ResultsComponent, selectors: [["lr-results"]], decls: 22, vars: 0, consts: [[1, "results-section", "section-pad"], [1, "section-wrap"], [1, "section-heading", "results-heading"], [1, "eyebrow"], [1, "results-placeholder"], [1, "placeholder-flower"], [1, "placeholder-index"]], template: function ResultsComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "div")(4, "span", 3);
            i0.ɵɵtext(5, "VOTRE EXP\u00C9RIENCE");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(6, "h2");
            i0.ɵɵtext(7, "Chaque peau est ");
            i0.ɵɵdomElementStart(8, "em");
            i0.ɵɵtext(9, "unique.");
            i0.ɵɵdomElementEnd()()();
            i0.ɵɵdomElementStart(10, "p");
            i0.ɵɵtext(11, "Nous partagerons ici des r\u00E9sultats authentiques, avec l\u2019accord des personnes concern\u00E9es.");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(12, "div", 4)(13, "span", 5);
            i0.ɵɵtext(14, "\u273F");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(15, "div")(16, "b");
            i0.ɵɵtext(17, "Un espace pour vos r\u00E9sultats v\u00E9rifi\u00E9s");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(18, "p");
            i0.ɵɵtext(19, "[X]");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(20, "span", 6);
            i0.ɵɵtext(21, "LA ROSA BIO \u00B7 [X]");
            i0.ɵɵdomElementEnd()()()();
        } }, encapsulation: 2 }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ResultsComponent, [{
        type: Component,
        args: [{
                selector: 'lr-results', standalone: true,
                template: `
    <section class="results-section section-pad"><div class="section-wrap">
      <div class="section-heading results-heading"><div><span class="eyebrow">VOTRE EXPÉRIENCE</span><h2>Chaque peau est <em>unique.</em></h2></div><p>Nous partagerons ici des résultats authentiques, avec l’accord des personnes concernées.</p></div>
      <div class="results-placeholder"><span class="placeholder-flower">✿</span><div><b>Un espace pour vos résultats vérifiés</b><p>[X]</p></div><span class="placeholder-index">LA ROSA BIO · [X]</span></div>
    </div></section>
  `
            }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ResultsComponent, { className: "ResultsComponent", filePath: "src/app/sections/results.component.ts", lineNumber: 12 }); })();
//# sourceMappingURL=results.component.js.map