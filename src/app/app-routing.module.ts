import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'splash',
    pathMatch: 'full'
  },
  {
    path: 'splash',
    loadChildren: () => import('./features/splash/splash.module').then( m => m.SplashPageModule)
  },
  {
    path: 'check-in',
    loadChildren: () => import('./features/check-in/check-in.module').then( m => m.CheckInPageModule)
  },
  {
    path: 'guest-list',
    loadChildren: () => import('./features/guest-list/guest-list.module').then( m => m.GuestListPageModule)
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
