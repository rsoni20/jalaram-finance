import { Component } from '@angular/core';
import { BuyerHero } from './buyer-hero/buyer-hero';
import { BuyerOffer } from './buyer-offer/buyer-offer';

@Component({
  selector: 'app-buyer',
  imports: [BuyerHero, BuyerOffer],
  templateUrl: './buyer.html',
  styleUrl: './buyer.scss',
})
export class Buyer {}
