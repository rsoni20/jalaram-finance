import { Component } from '@angular/core';
import { BuilderHero } from './builder-hero/builder-hero';
import { BuilderWhatWeOffer } from './builder-what-we-offer/builder-what-we-offer';
import { BuilderWhyBuildersChooseUs } from './builder-why-builders-choose-us/builder-why-builders-choose-us';

@Component({
  selector: 'app-builder',
  imports: [BuilderHero, BuilderWhatWeOffer, BuilderWhyBuildersChooseUs],
  templateUrl: './builder.html',
  styleUrl: './builder.scss',
})
export class Builder {}
