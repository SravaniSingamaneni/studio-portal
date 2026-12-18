import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { UserAuthService } from '../../services/user-auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrl: './sign-in.component.css',
})
export class SignInComponent {
  showPassword = false;

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
    remember: [false],
  });

  constructor(
    private fb: FormBuilder,
    private userAuthService: UserAuthService,
    private router: Router
  ) { }

  get f() { return this.form.controls; }

  onSubmit(): void {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = {
      email: this.form.value.email ?? '',
      password: this.form.value.password ?? ''
    };

    this.userAuthService.login(payload)
      .subscribe({

        next: (response) => {

          // Temporary browser-session storage
          sessionStorage.setItem(
            'authToken',
            response.token
          );

          sessionStorage.setItem(
            'userFullName',
            response.userFullName
          );

          this.router.navigate(['/']);

        },

        error: (error) => {

          console.error('Login failed:', {
            status: error.status,
            message: error.message
          });

          alert('Invalid email or password.');
        }

      });
  }
}
