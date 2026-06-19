import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="min-vh-100 d-flex align-items-center bg-light py-5">
      <div class="container">
        <div class="row justify-content-center">
          <div class="col-md-6 col-lg-5">
            <div class="card shadow-lg border-0">
              <div class="card-body p-4">
                <div class="text-center mb-4">
                  <span class="fs-1 text-success">&#127807;</span>
                  <h3 class="fw-bold mt-2">Create Account</h3>
                  <p class="text-muted">Join HealthyFood today</p>
                </div>
                <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">
                  <div class="mb-3">
                    <label class="form-label fw-semibold">Full Name</label>
                    <input
                      type="text"
                      class="form-control"
                      formControlName="name"
                      placeholder="Enter your full name"
                      [class.is-invalid]="isFieldInvalid('name')">
                    @if (isFieldInvalid('name')) {
                      <div class="invalid-feedback">Name is required</div>
                    }
                  </div>
                  <div class="mb-3">
                    <label class="form-label fw-semibold">Email</label>
                    <input
                      type="email"
                      class="form-control"
                      formControlName="email"
                      placeholder="Enter your email"
                      [class.is-invalid]="isFieldInvalid('email')">
                    @if (isFieldInvalid('email')) {
                      <div class="invalid-feedback">Please enter a valid email</div>
                    }
                  </div>
                  <div class="mb-3">
                    <label class="form-label fw-semibold">Phone Number</label>
                    <input
                      type="tel"
                      class="form-control"
                      formControlName="phone"
                      placeholder="Enter your phone number">
                  </div>
                  <div class="mb-3">
                    <label class="form-label fw-semibold">Password</label>
                    <input
                      type="password"
                      class="form-control"
                      formControlName="password"
                      placeholder="Create a password"
                      [class.is-invalid]="isFieldInvalid('password')">
                    @if (registerForm.get('password')?.value) {
                      <div class="mt-2">
                        <div class="d-flex gap-1 mb-1">
                          <div class="flex-fill password-strength-bar" [class]="getStrengthBarClass(1)"></div>
                          <div class="flex-fill password-strength-bar" [class]="getStrengthBarClass(2)"></div>
                          <div class="flex-fill password-strength-bar" [class]="getStrengthBarClass(3)"></div>
                          <div class="flex-fill password-strength-bar" [class]="getStrengthBarClass(4)"></div>
                        </div>
                        <small class="text-muted">{{ getStrengthText() }}</small>
                      </div>
                    }
                    @if (isFieldInvalid('password')) {
                      <div class="invalid-feedback d-block">
                        Password must be 8+ chars with uppercase, lowercase, number, and special character
                      </div>
                    }
                  </div>
                  <div class="mb-3">
                    <label class="form-label fw-semibold">Confirm Password</label>
                    <input
                      type="password"
                      class="form-control"
                      formControlName="confirmPassword"
                      placeholder="Confirm your password"
                      [class.is-invalid]="isFieldInvalid('confirmPassword')">
                    @if (isFieldInvalid('confirmPassword')) {
                      <div class="invalid-feedback">Passwords do not match</div>
                    }
                  </div>
                  <button type="submit" class="btn btn-success w-100 py-2 fw-semibold" [disabled]="loading">
                    @if (loading) {
                      <span class="spinner-border spinner-border-sm me-2"></span>
                    }
                    Create Account
                  </button>
                </form>
                <div class="text-center mt-3">
                  <span class="text-muted">Already have an account?</span>
                  <a routerLink="/login" class="text-success text-decoration-none fw-semibold"> Sign In</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .password-strength-bar {
      height: 4px;
      border-radius: 2px;
      background-color: #dee2e6;
    }
    .strength-weak { background-color: #dc3545; }
    .strength-fair { background-color: #ffc107; }
    .strength-good { background-color: #17a2b8; }
    .strength-strong { background-color: #28a745; }
  `]
})
export class RegisterComponent {
  registerForm: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private notification: NotificationService
  ) {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      password: ['', [Validators.required, this.passwordValidator]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });
  }

  passwordValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if (!value) return null;
    const hasUpperCase = /[A-Z]/.test(value);
    const hasLowerCase = /[a-z]/.test(value);
    const hasNumber = /[0-9]/.test(value);
    const hasSpecialChar = /[@$!%*?&]/.test(value);
    const valid = hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar && value.length >= 8;
    return valid ? null : { weakPassword: true };
  }

  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password');
    const confirmPassword = control.get('confirmPassword');
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }
    if (confirmPassword?.errors?.['passwordMismatch']) {
      confirmPassword.setErrors(null);
    }
    return null;
  }

  getPasswordStrength(): number {
    const password = this.registerForm.get('password')?.value || '';
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[@$!%*?&]/.test(password)) strength++;
    return strength;
  }

  getStrengthBarClass(index: number): string {
    const strength = this.getPasswordStrength();
    if (index <= strength) {
      if (strength <= 1) return 'strength-weak';
      if (strength === 2) return 'strength-fair';
      if (strength === 3) return 'strength-good';
      return 'strength-strong';
    }
    return '';
  }

  getStrengthText(): string {
    const strength = this.getPasswordStrength();
    if (strength <= 1) return 'Weak';
    if (strength === 2) return 'Fair';
    if (strength === 3) return 'Good';
    return 'Strong';
  }

  isFieldInvalid(field: string): boolean {
    const control = this.registerForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }
    this.loading = true;
    const { name, email, phone, password } = this.registerForm.value;
    this.authService.register({ name, email, phone: phone || '', password }).subscribe({
      next: () => {
        this.notification.success('Registration Successful! Please Login.');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.loading = false;
        const message = err.error?.message || 'Registration Failed';
        this.notification.error(message);
      }
    });
  }
}
