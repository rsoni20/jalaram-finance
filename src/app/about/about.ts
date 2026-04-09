import { Component } from '@angular/core';
import { AboutHero } from './about-hero/about-hero';
import { WhoWeAre } from './who-we-are/who-we-are';
import { Mission } from './mission/mission';
import { WhyChooseUs } from './why-choose-us/why-choose-us';

@Component({
  selector: 'app-about',
  imports: [AboutHero, WhoWeAre, Mission, WhyChooseUs],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {}
