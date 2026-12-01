import { Component } from '@angular/core';
import { Button } from '../../shared/ui/button/button';

@Component({
  imports: [Button],
  selector: 'app-booking-search',
  styleUrl: './booking-search.scss',
  templateUrl: './booking-search.html',
  host: {
    class: 'layout__section'
  }
})
export class BookingSearch {


  onClickButton() {
    console.log('button click')
  }
}
