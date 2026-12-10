import { inject, Service } from '@angular/core';
import { delay, Observable, of } from 'rxjs';
import { Rooms } from '../components/our-rooms/our-rooms';
import { HttpClient, HttpParams } from '@angular/common/http';

@Service()
export class RoomService {

    httpClient = inject(HttpClient);

    getRooms(params?: HttpParams): Observable<Rooms[]> {
        
        return this.httpClient.get<Rooms[]>('http://localhost:3000/rooms', {
            params
        })
    }

    getUsers() {
        return this.httpClient.get<Rooms[]>('http://localhost:3000/userss').pipe(delay(3000));
    }

    getCurrentUser() {
        return this.httpClient.get<Rooms[]>('http://localhost:3000/currentuser')
    }


}
