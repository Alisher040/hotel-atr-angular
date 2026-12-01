import { Component } from '@angular/core';
import { Hero } from '../../features/hero/hero';
import { BookingSearch } from '../../features/booking-search/booking-search';

@Component({
  imports: [Hero, BookingSearch],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {}
