import { Component } from '@angular/core';
import { ContactHero } from './contact-hero/contact-hero';
import { ContactInfo } from './contact-info/contact-info';
import { ContactSection } from './contact-section/contact-section';

@Component({
  selector: 'app-contact',
  imports: [ContactHero, ContactInfo, ContactSection],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {}
