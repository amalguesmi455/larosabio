import { Component } from '@angular/core';
import { LanguageService } from '../services/language.service';

@Component({ selector: 'lr-campaign', standalone: true, templateUrl: './campaign.component.html',
  styleUrl: './campaign.component.css'})
export class CampaignComponent { constructor(readonly language: LanguageService) {} }
