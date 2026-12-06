import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { BookingSearch } from '../../features/booking-search/booking-search';
import { OurRooms } from '../home/components/our-rooms/our-rooms';
import { HttpClient } from '@angular/common/http';
import { RoomService } from '../home/data-access/room-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';

@Component({
  imports: [BookingSearch, OurRooms],
  selector: 'app-rooms',
  styleUrl: './rooms.scss',
  templateUrl: './rooms.html',
})
export class Rooms implements OnInit{

  
  httpClient = inject(HttpClient);
  roomsService = inject(RoomService);
  destroyRef = inject(DestroyRef);
  rooms = signal([])
  isLoading = signal(false);

  ngOnInit(): void {
    this.initRoomsObservable();
  }

  initRoomsObservable(): void {
    this.isLoading.set(true);
    this.roomsService.getRooms()
     .pipe(
      finalize(() => {
        this.isLoading.set(false)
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
