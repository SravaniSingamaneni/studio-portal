import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, ValidationErrors, Validators } from '@angular/forms';
import { UserAuthService } from '../../services/user-auth.service';

// Group-level validator: passwords must match
function passwordsMatch(group: AbstractControl): ValidationErrors | null {
  const pw = group.get('password')?.value;
  const confirm = group.get('confirmPassword')?.value;
  return pw === confirm ? null : { mismatch: true };
}

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrl: './sign-up.component.css',
})
export class SignUpComponent {
  showPassword = false;
  submitted = false;

  form = this.fb.group(
    {
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d).{8,}$/)]],
      confirmPassword: ['', Validators.required],
      agree: [false, Validators.requiredTrue],
    },
    { validators: passwordsMatch }
  );

  constructor(
    private fb: FormBuilder,
    private userAuthService: UserAuthService
  ) { }

  get f() { return this.form.controls; }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    //API call
    const payload = {
      fullName: this.form.value.name ?? '',
      email: this.form.value.email ?? '',
      password: this.form.value.password ?? '',
      confirmPassword: this.form.value.confirmPassword ?? ''
    };

    this.userAuthService.register(payload)
      .subscribe({
        next: (response) => {
          console.log(response);
          alert('Registration Successful');
        },
        error: (error) => {
          console.error(error);
          alert('Registration Failed');
          //console.log('Full Error:', error);
          //alert(error.status);
          //alert(JSON.stringify(error.error));
        }
      });
  }
}
