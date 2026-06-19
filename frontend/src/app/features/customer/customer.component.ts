import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UserService } from '../../core/services/user.service';
import { OrderService } from '../../core/services/order.service';
import { SubscriptionService } from '../../core/services/subscription.service';
import { AuthService } from '../../core/services/auth.service';
import { User } from '../../core/models/user.model';
import { Order } from '../../core/models/order.model';
import { Subscription } from '../../core/models/subscription.model';

@Component({
  selector: 'app-customer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container py-4">
      <div class="row mb-4">
        <div class="col">
          <h2 class="fw-bold">Welcome, {{ user?.name || 'Customer' }}</h2>
          <p class="text-muted">Manage your orders and subscriptions</p>
        </div>
      </div>

      <div class="row g-4 mb-4">
        <div class="col-md-4">
          <div class="card border-0 shadow-sm bg-success text-white">
            <div class="card-body">
              <div class="d-flex justify-content-between align-items-center">
                <div>
                  <h6 class="text-uppercase opacity-75">Total Orders</h6>
                  <h2 class="mb-0 fw-bold">{{ orders.length }}</h2>
                </div>
                <span class="fs-1 opacity-50">&#128230;</span>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card border-0 shadow-sm bg-primary text-white">
            <div class="card-body">
              <div class="d-flex justify-content-between align-items-center">
                <div>
                  <h6 class="text-uppercase opacity-75">Active Subscriptions</h6>
                  <h2 class="mb-0 fw-bold">{{ subscriptions.length }}</h2>
                </div>
                <span class="fs-1 opacity-50">&#128197;</span>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card border-0 shadow-sm bg-info text-white">
            <div class="card-body">
              <div class="d-flex justify-content-between align-items-center">
                <div>
                  <h6 class="text-uppercase opacity-75">Total Spent</h6>
                  <h2 class="mb-0 fw-bold">{{ '$' + totalSpent.toFixed(2) }}</h2>
                </div>
                <span class="fs-1 opacity-50">&#128176;</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="row g-4">
        <div class="col-lg-8">
          <div class="card border-0 shadow-sm">
            <div class="card-header bg-white d-flex justify-content-between align-items-center">
              <h5 class="fw-bold mb-0">Recent Orders</h5>
              <a routerLink="/customer/orders" class="text-success text-decoration-none small">View All</a>
            </div>
            <div class="card-body">
              @if (orders.length === 0) {
                <p class="text-muted text-center py-3">No orders yet</p>
              } @else {
                @for (order of orders.slice(0, 5); track order.id) {
                  <div class="d-flex justify-content-between align-items-center py-2 border-bottom">
                    <div>
                      <span class="fw-semibold">Order #{{ order.id }}</span>
                      <span class="text-muted ms-2 small">{{ order.order_date | date:'shortDate' }}</span>
                    </div>
                    <div class="d-flex align-items-center gap-3">
                      <span class="badge" [ngClass]="getStatusClass(order.status)">{{ order.status }}</span>
                      <span class="fw-bold text-success">{{ '$' + order.final_amount.toFixed(2) }}</span>
                    </div>
                  </div>
                }
              }
            </div>
          </div>
        </div>
        <div class="col-lg-4">
          <div class="card border-0 shadow-sm">
            <div class="card-header bg-white">
              <h5 class="fw-bold mb-0">Profile</h5>
            </div>
            <div class="card-body">
              @if (user) {
                <div class="mb-3">
                  <label class="text-muted small">Name</label>
                  <p class="fw-semibold mb-0">{{ user.name }}</p>
                </div>
                <div class="mb-3">
                  <label class="text-muted small">Email</label>
                  <p class="fw-semibold mb-0">{{ user.email }}</p>
                </div>
                <div class="mb-3">
                  <label class="text-muted small">Phone</label>
                  <p class="fw-semibold mb-0">{{ user.phone || 'N/A' }}</p>
                </div>
                <div>
                  <label class="text-muted small">Role</label>
                  <p class="mb-0"><span class="badge bg-success">{{ user.role }}</span></p>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class CustomerComponent implements OnInit {
  user: User | null = null;
  orders: Order[] = [];
  subscriptions: Subscription[] = [];
  totalSpent = 0;

  constructor(
    private userService: UserService,
    private orderService: OrderService,
    private subscriptionService: SubscriptionService,
    private authService: AuthService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadProfile();
    this.loadOrders();
    this.loadSubscriptions();
  }

  loadProfile(): void {
    this.userService.getProfile().subscribe({
      next: (user) => {
        this.user = user;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load profile:', err);
        if (err.status === 401) {
          this.user = {
            id: 0,
            name: localStorage.getItem('user_name') || 'Customer',
            email: '',
            role: 'CUSTOMER',
            status: true
          };
        }
        this.cdr.detectChanges();
      }
    });
  }

  loadOrders(): void {
    this.orderService.getOrders().subscribe({
      next: (orders) => {
        this.orders = orders;
        this.totalSpent = orders.reduce((sum, o) => sum + o.final_amount, 0);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load orders:', err);
        this.orders = [];
        this.totalSpent = 0;
        this.cdr.detectChanges();
      }
    });
  }

  loadSubscriptions(): void {
    this.subscriptionService.getSubscriptions().subscribe({
      next: (subs) => {
        this.subscriptions = subs;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load subscriptions:', err);
        this.subscriptions = [];
        this.cdr.detectChanges();
      }
    });
  }

  getStatusClass(status: string): string {
    const classes: Record<string, string> = {
      'PENDING': 'bg-warning text-dark',
      'SHIPPED': 'bg-info text-white',
      'DELIVERED': 'bg-success',
      'CANCELLED': 'bg-danger'
    };
    return classes[status] || 'bg-secondary';
  }
}
