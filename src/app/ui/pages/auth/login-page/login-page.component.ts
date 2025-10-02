import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthServiece } from '../../../../application/auth/services/auth.service';
import { loginFormErrorProvider } from '../utilities/loginFormErrorProvider';
import { formBuilderValidation } from '../../../../application/common/formBuilderValidation';
import { loginRequest } from '../../../../application/auth/loginRequest';

@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.css'
})
export class LoginPageComponent {

  private logindFormBuilder = inject(FormBuilder);
  public router = inject(Router);
  public authService = inject(AuthServiece);
  public loginFormErrorProvider = loginFormErrorProvider;
  public formBuilderValidation = formBuilderValidation;

  public hasError = signal(false);
  public isPosting = signal(false);

  loginForm:FormGroup = this.logindFormBuilder.group(
    {
      email: ['',Validators.required,Validators.email],
      password: ['',Validators.required,Validators.minLength(6)]
    }
  )


  public loginFormSubmit()
  {

    const loginRequest = this.loginForm.value as loginRequest;
    // const {email = '',password = ''} = this.loginForm.value;

    if(this.loginForm.invalid){
      this.hasError.set(true);
      setTimeout(() => {
        this.hasError.set(false);
      }, 2000);
      return;
    }

    this.loginForm.reset(
      {
        email:'',
        password:'',
      }
    );

    this.authService
    .login(loginRequest)
    .subscribe((isAuthenticated) => {
      if(isAuthenticated){
        this.router.navigateByUrl('/')
      }
      this.hasError.set(true);
      setTimeout(() => {
        this.hasError.set(false);
      }, 2000);
    });
  }
}
