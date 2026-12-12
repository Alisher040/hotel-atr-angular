import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RoomDetailsService } from './data-access/room-details-service';
import { concatMap } from 'rxjs';

interface Image {
  large: string;
  first: string;
  second: string;
}

export interface RoomDetailsInfo {
  comforts: string[] 
  description: string;
  id: number;
  image: Image;
  price: number;
  title: string;
}

@Component({
  imports: [],
  selector: 'app-room-details',
  styleUrl: './room-details.scss',
  templateUrl: './room-details.html',
})
export class RoomDetails implements OnInit {

  public roomDetails = signal<RoomDetailsInfo>(null)

  private route = inject(ActivatedRoute);
  private roomId: string = '';
  private roomDetailsService = inject(RoomDetailsService);
  

  ngOnInit(): void {
    this.initRoomDetails();
  }

  initRoomDetails() {
    this.route.params
      .pipe(
        concatMap(params => {
          return this.roomDetailsService.roomDetails(params['id'])
        })
      )
      .subscribe((roomDetails: RoomDetailsInfo) => {
        this.roomDetails.set(roomDetails)
      })
  }


}
