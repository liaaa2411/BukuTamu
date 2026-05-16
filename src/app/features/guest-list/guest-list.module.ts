import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { GuestListPageRoutingModule } from './guest-list-routing.module';
import { GuestListPage } from './guest-list.page';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    GuestListPageRoutingModule
  ],
  declarations: [GuestListPage]
})
export class GuestListPageModule {}
