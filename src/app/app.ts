import { Component, computed, effect, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { DatePipe, DecimalPipe, NgTemplateOutlet, UpperCasePipe } from '@angular/common';
import { Layout } from './core/components/layout/layout';
import { Hero } from './pages/home/components/hero/hero';
import { TruncatePipe } from './shared/pipes/truncate-pipe';
import { UsercountPipe } from './shared/pipes/usercount-pipe';
import { Highlight } from './shared/directives/highlight';
import { BookingSearch } from './features/booking-search/booking-search';
import { Toast } from './core/components/toast/toast';

type User = {
  id: number;
  name: string;
}
@Component({
  imports: [
    FormsModule,
    Header,
    Layout,
    Hero,
    NgTemplateOutlet,
    DatePipe,
    UpperCasePipe,
    DecimalPipe,
    TruncatePipe,
    UsercountPipe,
    Highlight,
    BookingSearch,
    RouterOutlet,
    Toast
],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App implements OnInit{


  constructor() { 
  }

  ngOnInit() {
  }

  
  title = 'Hotel ATR';
  color = 'green';
  text = '';

  loremText = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.';

  summ = 5555;

  users: User[] = [
    { id: 1, name: 'John' },
    { id: 2, name: 'Jane' },
    { id: 3, name: 'Bob' },
  ];

  date = new Date()


  addUser() {
    this.users.push({ id: this.users.length + 1, name: 'New User' });
  }


  uppercase() {
    return this.text.toUpperCase();
  }
  
}
