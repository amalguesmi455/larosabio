import { Component, signal } from '@angular/core';
import { LanguageService } from '../services/language.service';

@Component({ selector: 'lr-faq', standalone: true, templateUrl: './faq.component.html',
  styleUrl: './faq.component.css'})
export class FaqComponent {
  constructor(readonly language: LanguageService) {}
  readonly openIndex = signal(0);
  items(): Array<{ question: string; answer: string }> {
    if (this.language.language() === 'en') return [
      { question: 'How do I use the powder?', answer: 'Follow the preparation, application and timing instructions printed on the product packaging.' },
      { question: 'Can I use it on sensitive areas?', answer: 'Check the approved areas and all precautions on the packaging before use.' },
      { question: 'Where can I find the ingredients?', answer: 'The product label contains the ingredient list and product-specific information.' },
      { question: 'How does the gold game work?', answer: 'Eligible sets and campaign terms are described in the gold game section. The Discovery set is not eligible.' },
      { question: 'How much is delivery and how do I pay?', answer: 'Delivery is listed at 6 DT. Payment is collected on delivery.' },
      { question: 'How is my order confirmed?', answer: 'Our team will call you to confirm your order details before dispatch.' }
    ];
    return [
      { question: 'Comment utiliser la poudre ?', answer: 'Suivez les indications de préparation, d’application et de durée inscrites sur l’emballage du produit.' },
      { question: 'Puis-je l’utiliser sur les zones sensibles ?', answer: 'Vérifiez les zones autorisées et toutes les précautions indiquées sur l’emballage avant utilisation.' },
      { question: 'Où trouver la liste des ingrédients ?', answer: 'L’étiquette du produit contient la composition et les informations propres à la poudre.' },
      { question: 'Comment fonctionne le Jeu de l’Or ?', answer: 'Les packs éligibles et les conditions de l’opération figurent dans la section Jeu de l’Or. Le Pack Découverte ne participe pas.' },
      { question: 'Quels sont les frais de livraison et le mode de paiement ?', answer: 'La livraison est affichée à 6 DT. Le paiement se fait à la livraison.' },
      { question: 'Comment ma commande est-elle confirmée ?', answer: 'Notre équipe vous appelle pour confirmer les détails de la commande avant l’envoi.' }
    ];
  }
  toggle(index: number): void { this.openIndex.update((current) => current === index ? -1 : index); }
}
