import { Routes } from '@angular/router';
import { AuthLayoutComponent } from '../../ui/pages/auth/layout/auth-layout/auth-layout.component';
import { RegisterPageComponent } from '../../ui/pages/auth/register-page/register-page.component';
import { LoginPageComponent } from '../../ui/pages/auth/login-page/login-page.component';

export const authRoutes: Routes = [
  {
    path:'',
    component: AuthLayoutComponent,
    children:[
      {
        path:'login',
        component: LoginPageComponent,
      },
      {
        path:'register',
        component: RegisterPageComponent,
      },
    ]
  },
]


export default authRoutes;
