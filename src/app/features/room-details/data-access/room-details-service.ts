import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { RoomDetailsInfo } from '../room-details';

@Service()
export class RoomDetailsService {

    http = inject(HttpClient);

    roomDetails(id: string) {
        return this.http.get<RoomDetailsInfo>('http://localhost:3000/rooms-details/' + id)
    }
}
