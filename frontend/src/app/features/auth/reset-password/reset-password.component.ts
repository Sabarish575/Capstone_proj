import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-reset-password',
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
                  <h3 class="fw-bold mt-2">Reset Password</h3>
                  <p class="text-muted">Enter your new password</p>
                </div>
                @if (!submitted) {
                  <form [formGroup]="resetForm" (ngSubmit)="onSubmit()">
                    <div class="mb-3">
                      <label class="form-label fw-semibold">New Password</label>
                      <input
                        type="password"
                        class="form-control"
                        formControlName="password"
                        placeholder="Enter new password"
                        [class.is-invalid]="isFieldInvalid('password')">
                      @if (isFieldInvalid('password')) {
                        <div class="invalid-feedback">Password must be 8+ chars</div>
                      }
                    </div>
                    <div class="mb-3">
                      <label class="form-label fw-semibold">Confirm Password</label>
                      <input
                        type="password"
                        class="form-control"
                        formControlName="confirmPassword"
                        placeholder="Confirm new password"
                        [class.is-invalid]="isFieldInvalid('confirmPassword')">
                      @if (isFieldInvalid('confirmPassword')) {
                        <div class="invalid-feedback">Passwords do not match</div>
                      }
                    </div>
                    <button type="submit" class="btn btn-success w-100 py-2 fw-semibold">Reset Password</button>
                  </form>
                } @else {
                  <div class="text-center">
                    <div class="alert alert-success">Password Reset Successfully!</div>
                    <a routerLink="/login" class="btn btn-outline-success">Go to Login</a>
                  </div>
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ResetPasswordComponent {
  resetForm: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {
    this.resetForm = this.fb.group({
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required]
    });
  }

  isFieldInvalid(field: string): boolean {
    const control = this.resetForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  onSubmit(): void {
    if (this.resetForm.invalid) {
      this.resetForm.markAllAsTouched();
      return;
    }
    this.submitted = true;
  }
}
