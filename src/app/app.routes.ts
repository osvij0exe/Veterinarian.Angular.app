import { Routes } from '@angular/router';
import { HomePageComponent } from './ui/common/home-page/home-page.component';

export const routes: Routes = [
  {
    path:'',
    component: HomePageComponent,
  },
  {
    path:'auth',
    loadChildren: () => import('./application/auth/auth.routes')
  },
  {
    path:'**',
    redirectTo:'',
  },

];
