import { CommonModule } from '@angular/common';
import { Component, inject, } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { loginService, User } from '@shared/api';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  imports: [
    CommonModule, ReactiveFormsModule, RouterModule
  ],
})
export class LoginComponent {
  loginForm: FormGroup;
  isLoading = false;

  // injectors
  private router: Router = inject(Router);
  private fb: FormBuilder = inject(FormBuilder);
  private loginService: loginService = inject(loginService);

  constructor() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) return;
    this.isLoading = true;

    const { email, password } = this.loginForm.value;

    this.loginService.login(email, password)
      .subscribe((value: User) => {
        // store logged user
        this.loginService.loggedUser.set(value);

        this.isLoading = false;

        // navigate
        this.router.navigate(['home']);
      });
  }
}
