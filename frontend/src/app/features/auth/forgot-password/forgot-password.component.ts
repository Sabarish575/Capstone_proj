import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="min-vh-100 d-flex align-items-center bg-light">
      <div class="container">
        <div class="row justify-content-center">
          <div class="col-md-5 col-lg-4">
            <div class="card shadow-lg border-0">
              <div class="card-body p-4">
                <div class="text-center mb-4">
                  <span class="fs-1 text-success">&#127807;</span>
                  <h3 class="fw-bold mt-2">Forgot Password?</h3>
                  <p class="text-muted">Enter your email to reset password</p>
                </div>
                @if (!submitted) {
                  <form [formGroup]="forgotForm" (ngSubmit)="onSubmit()">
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
                    <button type="submit" class="btn btn-success w-100 py-2 fw-semibold">Send Reset Link</button>
                  </form>
                } @else {
                  <div class="text-center">
                    <div class="alert alert-success">
                      If an account exists with this email, a password reset link has been sent.
                    </div>
                    <a routerLink="/login" class="btn btn-outline-success">Back to Login</a>
                  </div>
                }
                <div class="text-center mt-3">
                  <a routerLink="/login" class="text-success text-decoration-none small">Back to Login</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ForgotPasswordComponent {
  forgotForm: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {
    this.forgotForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  isFieldInvalid(field: string): boolean {
    const control = this.forgotForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  onSubmit(): void {
    if (this.forgotForm.invalid) {
      this.forgotForm.markAllAsTouched();
      return;
    }
    this.submitted = true;
  }
}
