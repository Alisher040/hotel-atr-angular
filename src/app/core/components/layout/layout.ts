import { Component, ViewEncapsulation } from '@angular/core';
import { Header } from '../../../layout/header/header';
import { RouterOutlet } from '@angular/router';
import { Footer } from '../../../layout/footer/footer';

@Component({
  imports: [Header, RouterOutlet, Footer],
  selector: 'app-layout',
  styleUrl: './layout.scss',
  templateUrl: './layout.html',
  encapsulation: ViewEncapsulation.None
})
export class Layout {}
