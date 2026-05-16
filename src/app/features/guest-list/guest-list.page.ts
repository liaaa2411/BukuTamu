import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Guest } from '../../core/models/guest.model';
import { GuestService } from '../../core/services/guest.service';

@Component({
  selector: 'app-guest-list',
  templateUrl: './guest-list.page.html',
  styleUrls: ['./guest-list.page.scss'],
  standalone: false
})
export class GuestListPage implements OnInit {
  guests$!: Observable<Guest[]>;

  constructor(private guestService: GuestService) {}

  ngOnInit() {
    this.guests$ = this.guestService.guests$;
  }

  getInitials(name: string): string {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  }
}
