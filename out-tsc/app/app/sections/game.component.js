import { Component, signal } from '@angular/core';
import * as i0 from "@angular/core";
function GameComponent_Conditional_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElementStart(0, "p", 4);
    i0.ɵɵtext(1);
    i0.ɵɵdomElementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.chosen());
} }
export class GameComponent {
    constructor() {
        this.index = signal(-1, ...(ngDevMode ? [{ debugName: "index" }] : []));
        this.chosen = signal('', ...(ngDevMode ? [{ debugName: "chosen" }] : []));
        this.inspirations = ['Prenez ce moment à votre rythme.', 'Un petit rituel, juste pour vous.', 'La douceur commence par une pause.'];
    }
    choose(value) { this.index.set(value); this.chosen.set(this.inspirations[value]); }
    static { this.ɵfac = function GameComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || GameComponent)(); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: GameComponent, selectors: [["lr-game"]], decls: 20, vars: 7, consts: [[1, "game-section", "section-pad"], [1, "game-inner", "section-wrap"], [1, "game-copy"], [1, "eyebrow"], ["aria-live", "polite", 1, "game-reveal"], ["aria-label", "Choisissez une rose", 1, "rose-choice"], ["aria-label", "Rose rose", 3, "click"], ["aria-label", "Rose terracotta", 3, "click"], ["aria-label", "Rose cr\u00E8me", 3, "click"]], template: function GameComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
            i0.ɵɵtext(4, "UNE PETITE PAUSE");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(5, "h2");
            i0.ɵɵtext(6, "Quelle rose");
            i0.ɵɵdomElement(7, "br");
            i0.ɵɵdomElementStart(8, "em");
            i0.ɵɵtext(9, "vous attire\u00A0?");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(10, "p");
            i0.ɵɵtext(11, "Choisissez une fleur et d\u00E9couvrez une petite inspiration pour votre moment \u00E0 vous.");
            i0.ɵɵdomElementEnd();
            i0.ɵɵconditionalCreate(12, GameComponent_Conditional_12_Template, 2, 1, "p", 4);
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(13, "div", 5)(14, "button", 6);
            i0.ɵɵdomListener("click", function GameComponent_Template_button_click_14_listener() { return ctx.choose(0); });
            i0.ɵɵtext(15, "\u273F");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(16, "button", 7);
            i0.ɵɵdomListener("click", function GameComponent_Template_button_click_16_listener() { return ctx.choose(1); });
            i0.ɵɵtext(17, "\u273F");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(18, "button", 8);
            i0.ɵɵdomListener("click", function GameComponent_Template_button_click_18_listener() { return ctx.choose(2); });
            i0.ɵɵtext(19, "\u273F");
            i0.ɵɵdomElementEnd()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(12);
            i0.ɵɵconditional(ctx.chosen() ? 12 : -1);
            i0.ɵɵadvance(2);
            i0.ɵɵclassProp("selected", ctx.index() === 0);
            i0.ɵɵadvance(2);
            i0.ɵɵclassProp("selected", ctx.index() === 1);
            i0.ɵɵadvance(2);
            i0.ɵɵclassProp("selected", ctx.index() === 2);
        } }, encapsulation: 2 }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(GameComponent, [{
        type: Component,
        args: [{
                selector: 'lr-game', standalone: true,
                template: `
    <section class="game-section section-pad"><div class="game-inner section-wrap">
      <div class="game-copy"><span class="eyebrow">UNE PETITE PAUSE</span><h2>Quelle rose<br><em>vous attire&nbsp;?</em></h2><p>Choisissez une fleur et découvrez une petite inspiration pour votre moment à vous.</p>
        @if (chosen()) { <p class="game-reveal" aria-live="polite">{{ chosen() }}</p> }
      </div>
      <div class="rose-choice" aria-label="Choisissez une rose">
        <button aria-label="Rose rose" (click)="choose(0)" [class.selected]="index() === 0">✿</button><button aria-label="Rose terracotta" (click)="choose(1)" [class.selected]="index() === 1">✿</button><button aria-label="Rose crème" (click)="choose(2)" [class.selected]="index() === 2">✿</button>
      </div>
    </div></section>
  `
            }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(GameComponent, { className: "GameComponent", filePath: "src/app/sections/game.component.ts", lineNumber: 16 }); })();
//# sourceMappingURL=game.component.js.map