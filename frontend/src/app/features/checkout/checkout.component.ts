import { forkJoin } from 'rxjs';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { OrderService } from '../../core/services/order.service';
import { ProductService } from '../../core/services/product.service';
import { SubscriptionService } from '../../core/services/subscription.service';
import { NotificationService } from '../../core/services/notification.service';
import { CartItem } from '../../core/models/cart.model';
import { Product } from '../../core/models/product.model';
import { OrderResponse } from '../../core/models/order.model';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="container py-4">
      <h2 class="fw-bold mb-4">Checkout</h2>

      @if (orderPlaced) {
        <div class="text-center py-5">
          <span class="fs-1 text-success">&#10004;</span>
          <h3 class="fw-bold mt-3 text-success">Order Placed Successfully!</h3>
          <p class="text-muted">Your order #{{ orderId }} has been placed</p>
          @if (discountAmount > 0) {
            <div class="alert alert-success mt-3 d-inline-block">
              <strong>Subscriber Discount Applied!</strong> You saved {{ '$' + discountAmount.toFixed(2) }}
            </div>
          }
          <div class="d-flex gap-3 justify-content-center mt-4">
            <a routerLink="/customer/orders" class="btn btn-success">View My Orders</a>
            <a routerLink="/products" class="btn btn-outline-success">Continue Shopping</a>
          </div>
        </div>
      } @else {
        <div class="row g-4">
          <div class="col-lg-8">
            <div class="card border-0 shadow-sm mb-4">
              <div class="card-body">
                <h5 class="fw-bold mb-3">Delivery Address</h5>
                <form [formGroup]="addressForm">
                  <div class="mb-3">
                    <label class="form-label">Street Address</label>
                    <input type="text" class="form-control" formControlName="street" placeholder="123 Main Street">
                  </div>
                  <div class="row g-3">
                    <div class="col-md-6">
                      <label class="form-label">City</label>
                      <input type="text" class="form-control" formControlName="city" placeholder="City">
                    </div>
                    <div class="col-md-6">
                      <label class="form-label">ZIP Code</label>
                      <input type="text" class="form-control" formControlName="zip" placeholder="12345">
                    </div>
                  </div>
                </form>
              </div>
            </div>

            <div class="card border-0 shadow-sm">
              <div class="card-body">
                <h5 class="fw-bold mb-3">Payment Method</h5>
                <div class="form-check mb-2">
                  <input class="form-check-input" type="radio" name="paymentMethod" id="cod" value="cod" [(ngModel)]="paymentMethod" checked>
                  <label class="form-check-label" for="cod">Cash on Delivery</label>
                </div>
                <div class="form-check mb-2">
                  <input class="form-check-input" type="radio" name="paymentMethod" id="card" value="card" [(ngModel)]="paymentMethod">
                  <label class="form-check-label" for="card">Credit/Debit Card</label>
                </div>
                <div class="form-check">
                  <input class="form-check-input" type="radio" name="paymentMethod" id="upi" value="upi" [(ngModel)]="paymentMethod">
                  <label class="form-check-label" for="upi">UPI</label>
                </div>
              </div>
            </div>
          </div>

          <div class="col-lg-4">
            <div class="card border-0 shadow-sm">
              <div class="card-body">
                <h5 class="fw-bold mb-3">Order Summary</h5>
                @for (item of cartItems; track item.cart_id) {
                  <div class="d-flex justify-content-between mb-2">
                    <span class="text-muted small">{{ getProduct(item.product_id)?.name }} x {{ item.quantity }}</span>
                    <span class="small">{{ '$' + ((getProduct(item.product_id)?.price || 0) * item.quantity).toFixed(2) }}</span>
                  </div>
                }
                <hr>
                <div class="d-flex justify-content-between mb-2">
                  <span>Subtotal</span>
                  <span class="fw-bold">{{ '$' + getTotal().toFixed(2) }}</span>
                </div>
                <div class="d-flex justify-content-between mb-2">
                  <span>Delivery</span>
                  <span class="text-success">Free</span>
                </div>
                @if (hasActiveSubscription) {
                  <div class="d-flex justify-content-between mb-2 text-success">
                    <span>Subscriber Discount (10%)</span>
                    <span class="fw-bold">-{{ '$' + (getTotal() * 0.10).toFixed(2) }}</span>
                  </div>
                }
                <hr>
                <div class="d-flex justify-content-between mb-3">
                  <span class="fw-bold fs-5">Total</span>
                  <span class="fw-bold fs-5 text-success">
                    {{ '$' + (hasActiveSubscription ? getTotal() * 0.90 : getTotal()).toFixed(2) }}
                  </span>
                </div>
                @if (hasActiveSubscription) {
                  <div class="alert alert-success py-2 mb-3 text-center small">
                    <strong>10% subscriber discount</strong> will be applied at checkout
                  </div>
                }
                <button class="btn btn-success w-100 py-2 fw-semibold" (click)="placeOrder()" [disabled]="placing">
                  @if (placing) {
                    <span class="spinner-border spinner-border-sm me-2"></span>
                  }
                  Place Order
                </button>
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `
})
export class CheckoutComponent implements OnInit {
  cartItems: CartItem[] = [];
  products: Map<number, Product> = new Map();
  addressForm: FormGroup;
  paymentMethod = 'cod';
  placing = false;
  orderPlaced = false;
  orderId = 0;
  hasActiveSubscription = false;
  discountAmount = 0;

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private orderService: OrderService,
    private productService: ProductService,
    private subscriptionService: SubscriptionService,
    private notification: NotificationService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    this.addressForm = this.fb.group({
      street: ['', Validators.required],
      city: ['', Validators.required],
      zip: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.checkSubscription();
    this.cartService.getCart().subscribe({
      next: (items) => {
        this.cartItems = items;
        this.loadProducts();
      },
      error: (err) => {
        console.error('Failed to load cart:', err);
        this.cartItems = [];
        this.cdr.detectChanges();
      }
    });
  }

  checkSubscription(): void {
    this.subscriptionService.getSubscriptions().subscribe({
      next: (subs) => {
        this.hasActiveSubscription = subs.some(s => s.is_active);
        this.cdr.detectChanges();
      },
      error: () => {
        this.hasActiveSubscription = false;
      }
    });
  }

  loadProducts(): void {
    const ids = [...new Set(this.cartItems.map(i => i.product_id))];
    ids.forEach(id => {
      this.productService.getProductById(id).subscribe({
        next: (product) => {
          this.products.set(id, product);
          this.cdr.detectChanges();
        },
        error: (err) => console.error('Failed to load product:', err)
      });
    });
  }

  getProduct(id: number): Product | undefined {
    return this.products.get(id);
  }

  getTotal(): number {
    return this.cartItems.reduce((sum, item) => {
      const product = this.getProduct(item.product_id);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);
  }

  placeOrder(): void {
    if (this.cartItems.length === 0) return;
    this.placing = true;
    const items = this.cartItems.map(item => ({
      product_id: item.product_id,
      quantity: item.quantity,
      price: this.getProduct(item.product_id)?.price || 0
    }));
    this.orderService.createOrder({ items }).subscribe({
      next: (response: OrderResponse) => {
        this.orderId = response.order_id;
        this.discountAmount = response.discount_amount;
        this.orderPlaced = true;
        this.placing = false;
        this.cartService.refreshCartCount();
        this.clearCart();
        if (response.subscriber_discount_applied) {
          this.notification.success(`Order placed! You saved $${response.discount_amount.toFixed(2)} with your subscription`);
        } else {
          this.notification.success('Order placed successfully!');
        }
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to place order:', err);
        this.placing = false;
        const msg = err.error?.message || 'Failed to place order';
        this.notification.error(msg);
        this.cdr.detectChanges();
      }
    });
  }

  clearCart(): void {
    if (this.cartItems.length === 0) return;
    const removals = this.cartItems.map(item => this.cartService.removeFromCart(item.cart_id));
    forkJoin(removals).subscribe({
      next: () => {
        this.cartItems = [];
        this.products.clear();
        this.cartService.refreshCartCount();
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Failed to clear cart after order:', err)
    });
  }
}
