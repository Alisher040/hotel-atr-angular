import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { Hero } from './components/hero/hero';
import { BookingSearch } from '../../features/booking-search/booking-search';
import { About } from './components/about/about';
import { OurRooms } from './components/our-rooms/our-rooms';
import { RoomService } from './data-access/room-service';
import { finalize } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HttpParams } from '@angular/common/http';

@Component({
  imports: [Hero, BookingSearch, About, OurRooms],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home implements OnInit {

  roomsService = inject(RoomService)
  rooms = signal([])
  destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    this.initRoomsObservable();
  }

  initRoomsObservable(): void {
    const params = new HttpParams().set('_limit', 3)
    this.roomsService.getRooms(params)
     .pipe(
      finalize(() => {
        // this.isLoading.set(false)
      }),
      takeUntilDestroyed(this.destroyRef)
     )
     .subscribe({
      next: (data: any) => {
        this.rooms.set(data)
      }
     })
  }
}
