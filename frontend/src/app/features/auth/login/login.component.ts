import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-login',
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
                  <h3 class="fw-bold mt-2">Welcome Back</h3>
                  <p class="text-muted">Sign in to your account</p>
                </div>
                <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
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
                    <label class="form-label fw-semibold">Password</label>
                    <div class="input-group">
                      <input
                        [type]="showPassword ? 'text' : 'password'"
                        class="form-control"
                        formControlName="password"
                        placeholder="Enter your password"
                        [class.is-invalid]="isFieldInvalid('password')">
                      <button class="btn btn-outline-secondary" type="button" (click)="showPassword = !showPassword">
                        {{ showPassword ? '&#128065;' : '&#128064;' }}
                      </button>
                      @if (isFieldInvalid('password')) {
                        <div class="invalid-feedback">Password is required</div>
                      }
                    </div>
                  </div>
                  <div class="d-flex justify-content-between align-items-center mb-3">
                    <div class="form-check">
                      <input class="form-check-input" type="checkbox" formControlName="rememberMe" id="rememberMe">
                      <label class="form-check-label" for="rememberMe">Remember Me</label>
                    </div>
                    <a routerLink="/forgot-password" class="text-success text-decoration-none small">Forgot Password?</a>
                  </div>
                  <button type="submit" class="btn btn-success w-100 py-2 fw-semibold" [disabled]="loading">
                    @if (loading) {
                      <span class="spinner-border spinner-border-sm me-2"></span>
                    }
                    Sign In
                  </button>
                </form>
                <div class="text-center mt-3">
                  <span class="text-muted">Don't have an account?</span>
                  <a routerLink="/register" class="text-success text-decoration-none fw-semibold"> Register</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  loginForm: FormGroup;
  showPassword = false;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private notification: NotificationService,
    private cartService: CartService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      rememberMe: [false]
    });
  }

  isFieldInvalid(field: string): boolean {
    const control = this.loginForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
    this.loading = true;
    const { email, password } = this.loginForm.value;
    this.authService.login({ email, password }).subscribe({
      next: () => {
        this.notification.success('Login Successful!');
        this.cartService.refreshCartCount();
        const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
        this.router.navigateByUrl(returnUrl);
      },
      error: (err) => {
        this.loading = false;
        if (err.status === 401) {
          this.notification.error('Invalid email or password');
        } else if (err.status === 0) {
          this.notification.error('Server unavailable. Please try again.');
        } else {
          this.notification.error(err.error?.message || 'Login failed. Please try again.');
        }
      }
    });
  }
}
