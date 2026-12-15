import { Component, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common/http";
import * as i2 from "@angular/forms";
export class OrderComponent {
    constructor(http) {
        this.http = http;
        this.packId = input('pack-one', ...(ngDevMode ? [{ debugName: "packId" }] : []));
        this.sending = signal(false, ...(ngDevMode ? [{ debugName: "sending" }] : []));
        this.error = signal(false, ...(ngDevMode ? [{ debugName: "error" }] : []));
        this.message = signal('', ...(ngDevMode ? [{ debugName: "message" }] : []));
        this.form = { fullName: '', phone: '', city: '', address: '', packId: 'pack-one', quantity: 1 };
    }
    ngOnChanges() { this.form.packId = this.packId(); }
    submit() {
        const sentAt = Number(localStorage.getItem('lr-order-sent-at') ?? 0);
        if (Date.now() - sentAt < 30_000) {
            this.error.set(true);
            this.message.set('Veuillez patienter avant de renvoyer une commande.');
            return;
        }
        this.sending.set(true);
        this.error.set(false);
        this.message.set('');
        this.http.post('/api/orders', this.form).subscribe({
            next: (response) => { localStorage.setItem('lr-order-sent-at', String(Date.now())); this.message.set(response.message); this.form.fullName = ''; this.form.phone = ''; this.form.city = ''; this.form.address = ''; this.sending.set(false); },
            error: (error) => { this.error.set(true); this.message.set(error.error?.message ?? 'Envoi impossible. Réessayez dans un instant.'); this.sending.set(false); }
        });
    }
    static { this.ɵfac = function OrderComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || OrderComponent)(i0.ɵɵdirectiveInject(i1.HttpClient)); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: OrderComponent, selectors: [["lr-order"]], inputs: { packId: [1, "packId"] }, features: [i0.ɵɵNgOnChangesFeature], decls: 70, vars: 11, consts: [["orderForm", "ngForm"], ["id", "commande", 1, "order-section", "section-pad"], [1, "order-layout", "section-wrap"], [1, "order-intro"], [1, "eyebrow"], [1, "order-steps"], [1, "order-form", 3, "ngSubmit"], [1, "form-top"], [1, "form-number"], ["name", "fullName", "required", "", "minlength", "2", "autocomplete", "name", "placeholder", "Votre nom complet", 3, "ngModelChange", "ngModel"], ["name", "phone", "required", "", "inputmode", "tel", "autocomplete", "tel", "placeholder", "+216 \u00B7\u00B7\u00B7 \u00B7\u00B7\u00B7 \u00B7\u00B7\u00B7", 3, "ngModelChange", "ngModel"], [1, "form-row"], ["name", "city", "required", "", "autocomplete", "address-level2", "placeholder", "Votre ville", 3, "ngModelChange", "ngModel"], ["name", "address", "required", "", "autocomplete", "street-address", "placeholder", "Votre adresse", 3, "ngModelChange", "ngModel"], ["name", "packId", "required", "", 3, "ngModelChange", "ngModel"], ["value", "pack-one"], ["value", "pack-two"], ["value", "pack-three"], ["name", "quantity", "type", "number", "min", "1", "max", "5", "required", "", 3, "ngModelChange", "ngModel"], [1, "server-total"], [1, "button", "button-dark", "form-submit", 3, "disabled"], ["aria-live", "polite", 1, "form-feedback"], [1, "form-privacy"]], template: function OrderComponent_Template(rf, ctx) { if (rf & 1) {
            const _r1 = i0.ɵɵgetCurrentView();
            i0.ɵɵelementStart(0, "section", 1)(1, "div", 2)(2, "div", 3)(3, "span", 4);
            i0.ɵɵtext(4, "ON S\u2019OCCUPE DE TOUT");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "h2");
            i0.ɵɵtext(6, "Votre commande,");
            i0.ɵɵelement(7, "br");
            i0.ɵɵelementStart(8, "em");
            i0.ɵɵtext(9, "en quelques \u00E9tapes.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(10, "p");
            i0.ɵɵtext(11, "Remplissez vos coordonn\u00E9es pour commander. Notre \u00E9quipe vous contactera pour confirmer les d\u00E9tails.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(12, "div", 5)(13, "span")(14, "b");
            i0.ɵɵtext(15, "01");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(16, " Vos coordonn\u00E9es");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(17, "span")(18, "b");
            i0.ɵɵtext(19, "02");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(20, " Confirmation");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(21, "span")(22, "b");
            i0.ɵɵtext(23, "03");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(24, " Livraison");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(25, "form", 6, 0);
            i0.ɵɵlistener("ngSubmit", function OrderComponent_Template_form_ngSubmit_25_listener() { i0.ɵɵrestoreView(_r1); return i0.ɵɵresetView(ctx.submit()); });
            i0.ɵɵelementStart(27, "div", 7)(28, "span");
            i0.ɵɵtext(29, "VOTRE COMMANDE");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(30, "span", 8);
            i0.ɵɵtext(31, "01 / 03");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(32, "label");
            i0.ɵɵtext(33, "Nom et pr\u00E9nom");
            i0.ɵɵelementStart(34, "input", 9);
            i0.ɵɵtwoWayListener("ngModelChange", function OrderComponent_Template_input_ngModelChange_34_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.form.fullName, $event) || (ctx.form.fullName = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(35, "label");
            i0.ɵɵtext(36, "T\u00E9l\u00E9phone");
            i0.ɵɵelementStart(37, "input", 10);
            i0.ɵɵtwoWayListener("ngModelChange", function OrderComponent_Template_input_ngModelChange_37_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.form.phone, $event) || (ctx.form.phone = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(38, "div", 11)(39, "label");
            i0.ɵɵtext(40, "Ville");
            i0.ɵɵelementStart(41, "input", 12);
            i0.ɵɵtwoWayListener("ngModelChange", function OrderComponent_Template_input_ngModelChange_41_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.form.city, $event) || (ctx.form.city = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(42, "label");
            i0.ɵɵtext(43, "Adresse");
            i0.ɵɵelementStart(44, "input", 13);
            i0.ɵɵtwoWayListener("ngModelChange", function OrderComponent_Template_input_ngModelChange_44_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.form.address, $event) || (ctx.form.address = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(45, "label");
            i0.ɵɵtext(46, "Votre pack");
            i0.ɵɵelementStart(47, "select", 14);
            i0.ɵɵtwoWayListener("ngModelChange", function OrderComponent_Template_select_ngModelChange_47_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.form.packId, $event) || (ctx.form.packId = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementStart(48, "option", 15);
            i0.ɵɵtext(49, "Pack 01 \u2014 [X]");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(50, "option", 16);
            i0.ɵɵtext(51, "Pack 02 \u2014 [X]");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(52, "option", 17);
            i0.ɵɵtext(53, "Pack 03 \u2014 [X]");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(54, "label");
            i0.ɵɵtext(55, "Quantit\u00E9");
            i0.ɵɵelementStart(56, "input", 18);
            i0.ɵɵtwoWayListener("ngModelChange", function OrderComponent_Template_input_ngModelChange_56_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.form.quantity, $event) || (ctx.form.quantity = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(57, "div", 19)(58, "span");
            i0.ɵɵtext(59, "Total de la commande");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(60, "strong");
            i0.ɵɵtext(61, "Calcul\u00E9 \u00E0 la confirmation");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(62, "button", 20);
            i0.ɵɵtext(63);
            i0.ɵɵelementStart(64, "span");
            i0.ɵɵtext(65, "\u2197");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(66, "p", 21);
            i0.ɵɵtext(67);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(68, "p", 22);
            i0.ɵɵtext(69, "Vos informations servent uniquement au traitement de la commande.");
            i0.ɵɵelementEnd()()()();
        } if (rf & 2) {
            const orderForm_r2 = i0.ɵɵreference(26);
            i0.ɵɵadvance(34);
            i0.ɵɵtwoWayProperty("ngModel", ctx.form.fullName);
            i0.ɵɵadvance(3);
            i0.ɵɵtwoWayProperty("ngModel", ctx.form.phone);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.form.city);
            i0.ɵɵadvance(3);
            i0.ɵɵtwoWayProperty("ngModel", ctx.form.address);
            i0.ɵɵadvance(3);
            i0.ɵɵtwoWayProperty("ngModel", ctx.form.packId);
            i0.ɵɵadvance(9);
            i0.ɵɵtwoWayProperty("ngModel", ctx.form.quantity);
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("disabled", ctx.sending() || !orderForm_r2.valid);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1("", ctx.sending() ? "Envoi\u2026" : "Envoyer ma commande", " ");
            i0.ɵɵadvance(3);
            i0.ɵɵclassProp("feedback-error", ctx.error());
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate(ctx.message());
        } }, dependencies: [FormsModule, i2.ɵNgNoValidate, i2.NgSelectOption, i2.ɵNgSelectMultipleOption, i2.DefaultValueAccessor, i2.NumberValueAccessor, i2.SelectControlValueAccessor, i2.NgControlStatus, i2.NgControlStatusGroup, i2.RequiredValidator, i2.MinLengthValidator, i2.MinValidator, i2.MaxValidator, i2.NgModel, i2.NgForm], encapsulation: 2 }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(OrderComponent, [{
        type: Component,
        args: [{
                selector: 'lr-order', standalone: true, imports: [FormsModule],
                template: `
    <section class="order-section section-pad" id="commande">
      <div class="order-layout section-wrap">
        <div class="order-intro"><span class="eyebrow">ON S’OCCUPE DE TOUT</span><h2>Votre commande,<br><em>en quelques étapes.</em></h2><p>Remplissez vos coordonnées pour commander. Notre équipe vous contactera pour confirmer les détails.</p><div class="order-steps"><span><b>01</b> Vos coordonnées</span><span><b>02</b> Confirmation</span><span><b>03</b> Livraison</span></div></div>
        <form class="order-form" (ngSubmit)="submit()" #orderForm="ngForm">
          <div class="form-top"><span>VOTRE COMMANDE</span><span class="form-number">01 / 03</span></div>
          <label>Nom et prénom<input name="fullName" [(ngModel)]="form.fullName" required minlength="2" autocomplete="name" placeholder="Votre nom complet"></label>
          <label>Téléphone<input name="phone" [(ngModel)]="form.phone" required inputmode="tel" autocomplete="tel" placeholder="+216 ··· ··· ···"></label>
          <div class="form-row"><label>Ville<input name="city" [(ngModel)]="form.city" required autocomplete="address-level2" placeholder="Votre ville"></label><label>Adresse<input name="address" [(ngModel)]="form.address" required autocomplete="street-address" placeholder="Votre adresse"></label></div>
          <label>Votre pack<select name="packId" [(ngModel)]="form.packId" required><option value="pack-one">Pack 01 — [X]</option><option value="pack-two">Pack 02 — [X]</option><option value="pack-three">Pack 03 — [X]</option></select></label>
          <label>Quantité<input name="quantity" [(ngModel)]="form.quantity" type="number" min="1" max="5" required></label>
          <div class="server-total"><span>Total de la commande</span><strong>Calculé à la confirmation</strong></div>
          <button class="button button-dark form-submit" [disabled]="sending() || !orderForm.valid">{{ sending() ? 'Envoi…' : 'Envoyer ma commande' }} <span>↗</span></button>
          <p class="form-feedback" [class.feedback-error]="error()" aria-live="polite">{{ message() }}</p>
          <p class="form-privacy">Vos informations servent uniquement au traitement de la commande.</p>
        </form>
      </div>
    </section>
  `
            }]
    }], () => [{ type: i1.HttpClient }], { packId: [{ type: i0.Input, args: [{ isSignal: true, alias: "packId", required: false }] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(OrderComponent, { className: "OrderComponent", filePath: "src/app/sections/order.component.ts", lineNumber: 28 }); })();
//# sourceMappingURL=order.component.js.map