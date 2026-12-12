import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-admin',
  styleUrl: './admin.scss',
  templateUrl: './admin.html',
})
export class Admin implements OnInit {

  httpClient = inject(HttpClient)

  ngOnInit(): void {
    this.getBookings()
  }

  getBookings() {
    this.httpClient.get('http://localhost:3000/api/admin/bookings').subscribe((data) => {
      console.log(data)
    })
  }
}
