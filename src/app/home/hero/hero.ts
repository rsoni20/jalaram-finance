import { Component } from '@angular/core';
import { ContactForm } from '../../controls/contact-form/contact-form';

@Component({
  selector: 'app-hero',
  imports: [ContactForm],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {}
