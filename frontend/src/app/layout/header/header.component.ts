import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-success sticky-top shadow-sm">
      <div class="container">
        <a class="navbar-brand d-flex align-items-center fw-bold" routerLink="/">
          <span class="fs-3 me-2">&#127807;</span>
          <span class="fs-5">HealthyFood</span>
        </a>
        <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav me-auto">
            <li class="nav-item">
              <a class="nav-link" routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Home</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/products" routerLinkActive="active">Products</a>
            </li>
            <li class="nav-item">
              @if (!authService.isLoggedIn() || authService.hasRole(['CUSTOMER'])) {
                <a class="nav-link" routerLink="/subscriptions" routerLinkActive="active">Plans</a>
              }
            </li>
            @if (authService.isLoggedIn()) {
              @if (authService.hasRole(['CUSTOMER'])) {
                <li class="nav-item">
                  <a class="nav-link" routerLink="/customer/dashboard" routerLinkActive="active">Dashboard</a>
                </li>
              }
              @if (authService.hasRole(['MANAGER'])) {
                <li class="nav-item">
                  <a class="nav-link" routerLink="/manager/dashboard" routerLinkActive="active">Dashboard</a>
                </li>
              }
              @if (authService.hasRole(['ADMIN'])) {
                <li class="nav-item">
                  <a class="nav-link" routerLink="/admin/dashboard" routerLinkActive="active">Dashboard</a>
                </li>
              }
            }
          </ul>
          <ul class="navbar-nav">
            @if (authService.isLoggedIn()) {
              @if (authService.hasRole(['CUSTOMER'])) {
                <li class="nav-item">
                  <a class="nav-link position-relative" routerLink="/cart">
                    <span class="fs-5">&#128722;</span>
                    @if (cartCount > 0) {
                      <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                        {{ cartCount }}
                      </span>
                    }
                  </a>
                </li>
              }
              <li class="nav-item dropdown">
                <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                  {{ authService.getUserName() || 'Account' }}
                </a>
                <ul class="dropdown-menu dropdown-menu-end">
                  @if (authService.hasRole(['CUSTOMER'])) {
                    <li><a class="dropdown-item" routerLink="/customer/dashboard">My Profile</a></li>
                    <li><a class="dropdown-item" routerLink="/customer/orders">My Orders</a></li>
                  }
                  @if (authService.hasRole(['MANAGER'])) {
                    <li><a class="dropdown-item" routerLink="/manager/dashboard">Manager Dashboard</a></li>
                  }
                  @if (authService.hasRole(['ADMIN'])) {
                    <li><a class="dropdown-item" routerLink="/admin/dashboard">Admin Dashboard</a></li>
                  }
                  <li><hr class="dropdown-divider"></li>
                  <li><a class="dropdown-item" (click)="logout()" style="cursor:pointer">Logout</a></li>
                </ul>
              </li>
            } @else {
              <li class="nav-item">
                <a class="nav-link" routerLink="/login">Login</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" routerLink="/register">Register</a>
              </li>
            }
          </ul>
        </div>
      </div>
    </nav>
  `
})
export class HeaderComponent {
  cartCount = 0;
  private cdr = inject(ChangeDetectorRef);

  constructor(public authService: AuthService, private cartService: CartService) {
    this.cartService.cartCount$.subscribe(count => {
      this.cartCount = count;
      this.cdr.detectChanges();
    });
    if (this.authService.isLoggedIn()) {
      this.cartService.refreshCartCount();
    }
  }

  logout(): void {
    this.authService.logout();
    window.location.href = '/';
  }
}
