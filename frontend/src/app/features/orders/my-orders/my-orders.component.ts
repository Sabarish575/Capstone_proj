import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { OrderService } from '../../../core/services/order.service';
import { Order } from '../../../core/models/order.model';

@Component({
  selector: 'app-my-orders',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container py-4">
      <h2 class="fw-bold mb-4">My Orders</h2>

      @if (loading) {
        <div class="text-center py-5">
          <div class="spinner-border text-success" role="status"></div>
        </div>
      } @else if (orders.length === 0) {
        <div class="text-center py-5">
          <span class="fs-1">&#128230;</span>
          <h4 class="mt-3">No Orders Yet</h4>
          <p class="text-muted">Start shopping to place your first order</p>
          <a routerLink="/products" class="btn btn-success">Browse Products</a>
        </div>
      } @else {
        <div class="card border-0 shadow-sm">
          <div class="card-body p-0">
            <div class="table-responsive">
              <table class="table table-hover mb-0">
                <thead class="table-light">
                  <tr>
                    <th>Order ID</th>
                    <th>Date</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  @for (order of orders; track order.id) {
                    <tr>
                      <td class="fw-bold">#{{ order.id }}</td>
                      <td>{{ order.order_date | date:'mediumDate' }}</td>
                      <td class="text-success fw-bold">{{ '$' + order.final_amount.toFixed(2) }}</td>
                      <td>
                        <span class="badge" [ngClass]="getStatusClass(order.status)">{{ order.status }}</span>
                      </td>
                      <td>
                        <a [routerLink]="['/orders', order.id]" class="btn btn-outline-success btn-sm">View Details</a>
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>
        </div>
      }
    </div>
  `
})
export class MyOrdersComponent implements OnInit {
  orders: Order[] = [];
  loading = true;

  constructor(private orderService: OrderService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.orderService.getOrders().subscribe({
      next: (orders) => {
        this.orders = orders;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load orders:', err);
        this.loading = false;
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
