import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { KztToUsdPipe } from '../../../../shared/pipes/kzt-to-usd-pipe';

@Component({
  imports: [
    KztToUsdPipe,
    CurrencyPipe, 
    RouterLink],
  selector: 'app-room-card',
  styleUrl: './room-card.scss',
  templateUrl: './room-card.html',
  host: {
    class: 'room-card'
  }
})
export class RoomCard {

  id = input.required<number>();
  description = input.required<string>();
  price = input.required<number>();
  title = input.required<string>();
  imageLink = input.required<string>();

}
