import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService, UserLogin } from '../../core/auth-service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  
   authService = inject(AuthService);
   
  
   formGroup = new FormGroup({
    login: new FormControl(null, {
      nonNullable: true,
      validators: [Validators.required]
    },),
    password: new FormControl(null, {
      nonNullable: true,
      validators: [Validators.required]
    })
   });

   login() {
      this.authService.login(this.formGroup.getRawValue())
   }

}
