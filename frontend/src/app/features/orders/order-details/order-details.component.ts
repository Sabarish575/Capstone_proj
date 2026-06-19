import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { OrderService } from '../../../core/services/order.service';
import { OrderDetail } from '../../../core/models/order.model';

@Component({
  selector: 'app-order-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container py-4">
      @if (loading) {
        <div class="text-center py-5">
          <div class="spinner-border text-success" role="status"></div>
        </div>
      } @else if (order) {
        <div class="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 class="fw-bold mb-1">Order #{{ order.id }}</h2>
            <p class="text-muted">Placed on {{ order.order_date | date:'fullDate' }}</p>
          </div>
          <a routerLink="/customer/orders" class="btn btn-outline-success">Back to Orders</a>
        </div>

        <div class="row g-4">
          <div class="col-lg-8">
            <div class="card border-0 shadow-sm">
              <div class="card-body">
                <h5 class="fw-bold mb-3">Order Items</h5>
                @for (item of order.items; track $index) {
                  <div class="d-flex justify-content-between align-items-center py-2 border-bottom">
                    <div>
                      <span class="fw-semibold">Product #{{ item.product_id }}</span>
                      <span class="text-muted ms-2">x {{ item.quantity }}</span>
                    </div>
                    <span class="fw-bold">{{ '$' + (item.price * item.quantity).toFixed(2) }}</span>
                  </div>
                }
              </div>
            </div>
          </div>
          <div class="col-lg-4">
            <div class="card border-0 shadow-sm">
              <div class="card-body">
                <h5 class="fw-bold mb-3">Order Summary</h5>
                <div class="d-flex justify-content-between mb-2">
                  <span class="text-muted">Status</span>
                  <span class="badge" [ngClass]="getStatusClass(order.status)">{{ order.status }}</span>
                </div>
                <div class="d-flex justify-content-between mb-2">
                  <span class="text-muted">Items</span>
                  <span>{{ order.items.length }}</span>
                </div>
                <hr>
                <div class="d-flex justify-content-between mb-2">
                  <span>Subtotal</span>
                  <span>{{ '$' + order.total_amount.toFixed(2) }}</span>
                </div>
                @if (order.discount_amount > 0) {
                  <div class="d-flex justify-content-between mb-2 text-success">
                    <span>Subscriber Discount (10%)</span>
                    <span class="fw-bold">-{{ '$' + order.discount_amount.toFixed(2) }}</span>
                  </div>
                }
                <hr>
                <div class="d-flex justify-content-between">
                  <span class="fw-bold fs-5">Total</span>
                  <span class="fw-bold fs-5 text-success">{{ '$' + order.final_amount.toFixed(2) }}</span>
                </div>
              </div>
            </div>

            <div class="card border-0 shadow-sm mt-3">
              <div class="card-body">
                <h5 class="fw-bold mb-3">Order Tracking</h5>
                <div class="tracking-steps">
                  <div class="step completed">
                    <div class="step-icon bg-success text-white rounded-circle d-flex align-items-center justify-content-center" style="width:30px;height:30px;">&#10003;</div>
                    <span class="ms-2">Order Placed</span>
                  </div>
                  <div class="step" [class.completed]="order.status === 'SHIPPED' || order.status === 'DELIVERED'">
                    <div class="step-icon rounded-circle d-flex align-items-center justify-content-center" style="width:30px;height:30px;"
                      [ngClass]="order.status === 'SHIPPED' || order.status === 'DELIVERED' ? 'bg-success text-white' : 'bg-light'">
                      @if (order.status === 'SHIPPED' || order.status === 'DELIVERED') { &#10003; }
                    </div>
                    <span class="ms-2">Shipped</span>
                  </div>
                  <div class="step" [class.completed]="order.status === 'DELIVERED'">
                    <div class="step-icon rounded-circle d-flex align-items-center justify-content-center" style="width:30px;height:30px;"
                      [ngClass]="order.status === 'DELIVERED' ? 'bg-success text-white' : 'bg-light'">
                      @if (order.status === 'DELIVERED') { &#10003; }
                    </div>
                    <span class="ms-2">Delivered</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .tracking-steps .step {
      display: flex;
      align-items: center;
      padding: 8px 0;
    }
    .tracking-steps .step:not(.completed) {
      opacity: 0.5;
    }
  `]
})
export class OrderDetailsComponent implements OnInit {
  order: OrderDetail | null = null;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private orderService: OrderService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.orderService.getOrderById(id).subscribe({
      next: (order) => {
        this.order = order;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load order details:', err);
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
