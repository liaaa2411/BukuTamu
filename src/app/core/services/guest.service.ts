import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Guest } from '../models/guest.model';

@Injectable({
  providedIn: 'root'
})
export class GuestService {
  private guests: Guest[] = [];
  private guestsSubject = new BehaviorSubject<Guest[]>([]);

  guests$: Observable<Guest[]> = this.guestsSubject.asObservable();

  constructor() {}

  addGuest(guestData: Omit<Guest, 'id' | 'timestamp'>) {
    const newGuest: Guest = {
      ...guestData,
      id: Date.now().toString(),
      timestamp: new Date()
    };
    // Menambahkan di awal array agar data terbaru tampil di atas
    this.guests.unshift(newGuest);
    this.guestsSubject.next([...this.guests]);
  }

  getGuests(): Guest[] {
    return [...this.guests];
  }
}
