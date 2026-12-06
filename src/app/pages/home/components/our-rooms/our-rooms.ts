import { Component, DestroyRef, inject, input, OnInit, signal } from '@angular/core';
import { RoomCard } from '../../ui/room-card/room-card';
import { RoomService } from '../../data-access/room-service';
import { AsyncPipe } from '@angular/common';
import { catchError, finalize, Subject } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

export type Rooms = {
  id: number;
  title: string;
  description: string;
  link: string;
  price: number;
}

@Component({
  imports: [RoomCard, AsyncPipe],
  selector: 'app-our-rooms',
  styleUrl: './our-rooms.scss',
  templateUrl: './our-rooms.html',
})
export class OurRooms implements OnInit {

  rooms = input<Rooms[]>([]);

  ngOnInit(): void {
    
  }


  


}
