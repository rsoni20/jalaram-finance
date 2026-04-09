import { Component } from '@angular/core';
import { Hero } from './hero/hero';
import { Services } from './services/services';
import { Trust } from './trust/trust';
import { Process } from './process/process';
import { Cta } from './cta/cta';

@Component({
  selector: 'app-home',
  imports: [Hero, Services, Trust, Process, Cta],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
