import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RoomDetailsService } from './data-access/room-details-service';
import { concatMap } from 'rxjs';
import { Sidebar } from '../../shared/ui/sidebar/sidebar';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MessageService, ToastMessage } from '../../core/message-service';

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
  imports: [Sidebar, ReactiveFormsModule],
  selector: 'app-room-details',
  styleUrl: './room-details.scss',
  templateUrl: './room-details.html',
})
export class RoomDetails implements OnInit {

  public roomDetails = signal<RoomDetailsInfo>(null)

  private route = inject(ActivatedRoute);
  private roomId: string = '';
  private roomDetailsService = inject(RoomDetailsService);
  private messageService = inject(MessageService);


  bookingFormGroup = new FormGroup(
    {
      bookingNumber: new FormControl(),
      guestName: new FormControl(),
      checkIn: new FormControl(),
      checkOut: new FormControl(),
      status: new FormControl('pending'),
    }
  );

  
  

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

  booking() {
    const params = {
      ...this.bookingFormGroup.value,
      roomId: this.roomId
    }

    this.roomDetailsService.booking(params).subscribe(() => {
      const message: ToastMessage = {
        text: 'Успешно забронировали',
        type: 'success',
        title: 'Room details'
      }
      this.messageService.show(message, 7000)
    })
    
  }


}
