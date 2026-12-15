import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpHeaders } from '@angular/common/http';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common/http";
import * as i2 from "@angular/forms";
import * as i3 from "@angular/common";
const _forTrack0 = ($index, $item) => $item._id;
function AdminComponent_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 4)(1, "span", 6);
    i0.ɵɵtext(2, "ACC\u00C8S S\u00C9CURIS\u00C9");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "h1");
    i0.ɵɵtext(4, "Bienvenue.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6, "Connectez-vous pour g\u00E9rer les commandes.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "form", 7);
    i0.ɵɵlistener("ngSubmit", function AdminComponent_Conditional_11_Template_form_ngSubmit_7_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.login()); });
    i0.ɵɵelementStart(8, "label");
    i0.ɵɵtext(9, "Mot de passe");
    i0.ɵɵelementStart(10, "input", 8);
    i0.ɵɵtwoWayListener("ngModelChange", function AdminComponent_Conditional_11_Template_input_ngModelChange_10_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.password, $event) || (ctx_r1.password = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "button", 9);
    i0.ɵɵtext(12);
    i0.ɵɵelementStart(13, "span");
    i0.ɵɵtext(14, "\u2197");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(15, "p", 10);
    i0.ɵɵtext(16);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(10);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.password);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", ctx_r1.busy() ? "Connexion\u2026" : "Se connecter", " ");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.error());
} }
function AdminComponent_Conditional_12_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 13);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.error());
} }
function AdminComponent_Conditional_12_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 14);
    i0.ɵɵtext(1, "Chargement\u2026");
    i0.ɵɵelementEnd();
} }
function AdminComponent_Conditional_12_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 14);
    i0.ɵɵtext(1, "Aucune commande pour le moment.");
    i0.ɵɵelementEnd();
} }
function AdminComponent_Conditional_12_Conditional_12_For_18_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "tr")(1, "td")(2, "b");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "small");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "td");
    i0.ɵɵtext(7);
    i0.ɵɵelementStart(8, "small");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(10, "td");
    i0.ɵɵtext(11);
    i0.ɵɵelementStart(12, "small");
    i0.ɵɵtext(13);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(14, "td");
    i0.ɵɵtext(15);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "td");
    i0.ɵɵtext(17);
    i0.ɵɵpipe(18, "date");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "td")(20, "select", 18);
    i0.ɵɵlistener("change", function AdminComponent_Conditional_12_Conditional_12_For_18_Template_select_change_20_listener($event) { const order_r5 = i0.ɵɵrestoreView(_r4).$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.updateStatus(order_r5, $event)); });
    i0.ɵɵelementStart(21, "option", 19);
    i0.ɵɵtext(22, "Nouvelle");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "option", 20);
    i0.ɵɵtext(24, "Confirm\u00E9e");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "option", 21);
    i0.ɵɵtext(26, "Exp\u00E9di\u00E9e");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "option", 22);
    i0.ɵɵtext(28, "Livr\u00E9e");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(29, "option", 23);
    i0.ɵɵtext(30, "Annul\u00E9e");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const order_r5 = ctx.$implicit;
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(order_r5.fullName);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(order_r5.phone);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(order_r5.address);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(order_r5.city);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(order_r5.packId);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Quantit\u00E9 : ", order_r5.quantity);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", (order_r5.total / 1000).toFixed(3), " DT");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind4(18, 9, order_r5.createdAt, "short", "", "fr-TN"));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("value", order_r5.status);
} }
function AdminComponent_Conditional_12_Conditional_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 15)(1, "table", 17)(2, "thead")(3, "tr")(4, "th");
    i0.ɵɵtext(5, "Commande");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "th");
    i0.ɵɵtext(7, "Coordonn\u00E9es");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "th");
    i0.ɵɵtext(9, "Pack");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "th");
    i0.ɵɵtext(11, "Total");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "th");
    i0.ɵɵtext(13, "Date");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "th");
    i0.ɵɵtext(15, "Statut");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(16, "tbody");
    i0.ɵɵrepeaterCreate(17, AdminComponent_Conditional_12_Conditional_12_For_18_Template, 31, 14, "tr", null, _forTrack0);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(17);
    i0.ɵɵrepeater(ctx_r1.orders());
} }
function AdminComponent_Conditional_12_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 5)(1, "div", 11)(2, "div")(3, "span", 6);
    i0.ɵɵtext(4, "GESTION");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h1");
    i0.ɵɵtext(6, "Commandes");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "button", 12);
    i0.ɵɵlistener("click", function AdminComponent_Conditional_12_Template_button_click_7_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.logout()); });
    i0.ɵɵtext(8, "D\u00E9connexion");
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(9, AdminComponent_Conditional_12_Conditional_9_Template, 2, 1, "p", 13);
    i0.ɵɵconditionalCreate(10, AdminComponent_Conditional_12_Conditional_10_Template, 2, 0, "p", 14)(11, AdminComponent_Conditional_12_Conditional_11_Template, 2, 0, "p", 14)(12, AdminComponent_Conditional_12_Conditional_12_Template, 19, 0, "div", 15);
    i0.ɵɵelementStart(13, "button", 16);
    i0.ɵɵlistener("click", function AdminComponent_Conditional_12_Template_button_click_13_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.loadOrders()); });
    i0.ɵɵtext(14, "Actualiser les commandes \u21BB");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(9);
    i0.ɵɵconditional(ctx_r1.error() ? 9 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.busy() ? 10 : !ctx_r1.orders().length ? 11 : 12);
} }
export class AdminComponent {
    constructor(http) {
        this.http = http;
        this.token = signal(sessionStorage.getItem('lr-admin-token') ?? '', ...(ngDevMode ? [{ debugName: "token" }] : []));
        this.orders = signal([], ...(ngDevMode ? [{ debugName: "orders" }] : []));
        this.busy = signal(false, ...(ngDevMode ? [{ debugName: "busy" }] : []));
        this.error = signal('', ...(ngDevMode ? [{ debugName: "error" }] : []));
        this.password = '';
        if (this.token())
            this.loadOrders();
    }
    login() {
        this.busy.set(true);
        this.error.set('');
        this.http.post('/api/admin/login', { password: this.password }).subscribe({
            next: ({ token }) => { this.token.set(token); sessionStorage.setItem('lr-admin-token', token); this.password = ''; this.loadOrders(); },
            error: (error) => { this.error.set(error.error?.message ?? 'Connexion impossible.'); this.busy.set(false); }
        });
    }
    loadOrders() {
        this.busy.set(true);
        this.error.set('');
        this.http.get('/api/admin/orders', { headers: this.headers() }).subscribe({
            next: (orders) => { this.orders.set(orders); this.busy.set(false); },
            error: (error) => {
                this.busy.set(false);
                this.error.set(error.error?.message ?? 'Impossible de charger les commandes.');
                if (error.status === 401)
                    this.clearSession();
            }
        });
    }
    updateStatus(order, event) {
        const status = event.target.value;
        this.http.patch(`/api/admin/orders/${order._id}/status`, { status }, { headers: this.headers() }).subscribe({
            next: (updated) => this.orders.update((orders) => orders.map((item) => item._id === updated._id ? updated : item)),
            error: (error) => this.error.set(error.error?.message ?? 'Modification impossible.')
        });
    }
    logout() {
        this.http.post('/api/admin/logout', {}, { headers: this.headers() }).subscribe({ complete: () => this.clearSession(), error: () => this.clearSession() });
    }
    headers() { return new HttpHeaders({ Authorization: `Bearer ${this.token()}` }); }
    clearSession() { sessionStorage.removeItem('lr-admin-token'); this.token.set(''); this.orders.set([]); }
    static { this.ɵfac = function AdminComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AdminComponent)(i0.ɵɵdirectiveInject(i1.HttpClient)); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AdminComponent, selectors: [["ng-component"]], decls: 13, vars: 1, consts: [[1, "admin-page"], [1, "admin-header"], ["href", "/", 1, "brand"], [1, "brand-mark"], [1, "admin-login"], [1, "admin-content"], [1, "eyebrow"], [3, "ngSubmit"], ["type", "password", "name", "password", "autocomplete", "current-password", "required", "", 3, "ngModelChange", "ngModel"], [1, "button", "button-dark", 3, "disabled"], ["aria-live", "polite", 1, "form-feedback", "feedback-error"], [1, "admin-title"], [1, "button", "button-outline", 3, "click"], ["aria-live", "polite", 1, "admin-error"], [1, "admin-empty"], [1, "orders-table-wrap"], [1, "text-link", "refresh-button", 3, "click"], [1, "orders-table"], [3, "change", "value"], ["value", "new"], ["value", "confirmed"], ["value", "shipped"], ["value", "delivered"], ["value", "cancelled"]], template: function AdminComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "main", 0)(1, "header", 1)(2, "a", 2)(3, "span", 3);
            i0.ɵɵtext(4, "R");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "span");
            i0.ɵɵtext(6, "la rosa ");
            i0.ɵɵelementStart(7, "b");
            i0.ɵɵtext(8, "bio");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(9, "span");
            i0.ɵɵtext(10, "ESPACE ADMIN");
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(11, AdminComponent_Conditional_11_Template, 17, 4, "section", 4)(12, AdminComponent_Conditional_12_Template, 15, 2, "section", 5);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance(11);
            i0.ɵɵconditional(!ctx.token() ? 11 : 12);
        } }, dependencies: [CommonModule, FormsModule, i2.ɵNgNoValidate, i2.NgSelectOption, i2.ɵNgSelectMultipleOption, i2.DefaultValueAccessor, i2.NgControlStatus, i2.NgControlStatusGroup, i2.RequiredValidator, i2.NgModel, i2.NgForm, i3.DatePipe], encapsulation: 2 }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AdminComponent, [{
        type: Component,
        args: [{
                standalone: true, imports: [CommonModule, FormsModule],
                template: `
    <main class="admin-page">
      <header class="admin-header"><a href="/" class="brand"><span class="brand-mark">R</span><span>la rosa <b>bio</b></span></a><span>ESPACE ADMIN</span></header>
      @if (!token()) {
        <section class="admin-login"><span class="eyebrow">ACCÈS SÉCURISÉ</span><h1>Bienvenue.</h1><p>Connectez-vous pour gérer les commandes.</p>
          <form (ngSubmit)="login()"><label>Mot de passe<input type="password" name="password" [(ngModel)]="password" autocomplete="current-password" required></label><button class="button button-dark" [disabled]="busy()">{{ busy() ? 'Connexion…' : 'Se connecter' }} <span>↗</span></button><p class="form-feedback feedback-error" aria-live="polite">{{ error() }}</p></form>
        </section>
      } @else {
        <section class="admin-content"><div class="admin-title"><div><span class="eyebrow">GESTION</span><h1>Commandes</h1></div><button class="button button-outline" (click)="logout()">Déconnexion</button></div>
          @if (error()) { <p class="admin-error" aria-live="polite">{{ error() }}</p> }
          @if (busy()) { <p class="admin-empty">Chargement…</p> }
          @else if (!orders().length) { <p class="admin-empty">Aucune commande pour le moment.</p> }
          @else {
            <div class="orders-table-wrap"><table class="orders-table"><thead><tr><th>Commande</th><th>Coordonnées</th><th>Pack</th><th>Total</th><th>Date</th><th>Statut</th></tr></thead><tbody>
              @for (order of orders(); track order._id) {
                <tr><td><b>{{ order.fullName }}</b><small>{{ order.phone }}</small></td><td>{{ order.address }}<small>{{ order.city }}</small></td><td>{{ order.packId }}<small>Quantité : {{ order.quantity }}</small></td><td>{{ (order.total / 1000).toFixed(3) }} DT</td><td>{{ order.createdAt | date:'short':'':'fr-TN' }}</td><td><select [value]="order.status" (change)="updateStatus(order, $event)"><option value="new">Nouvelle</option><option value="confirmed">Confirmée</option><option value="shipped">Expédiée</option><option value="delivered">Livrée</option><option value="cancelled">Annulée</option></select></td></tr>
              }
            </tbody></table></div>
          }
          <button class="text-link refresh-button" (click)="loadOrders()">Actualiser les commandes ↻</button>
        </section>
      }
    </main>
  `
            }]
    }], () => [{ type: i1.HttpClient }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AdminComponent, { className: "AdminComponent", filePath: "src/app/pages/admin.component.ts", lineNumber: 34 }); })();
//# sourceMappingURL=admin.component.js.map