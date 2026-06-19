import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { catchError, forkJoin, of, timeout } from 'rxjs';
import { CartService } from '../../core/services/cart.service';
import { ProductService } from '../../core/services/product.service';
import { NotificationService } from '../../core/services/notification.service';
import { CartItem } from '../../core/models/cart.model';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container py-4">
      <h2 class="fw-bold mb-4">Shopping Cart</h2>

      @if (loading) {
        <div class="text-center py-5">
          <div class="spinner-border text-success" role="status"></div>
        </div>
      } @else if (cartItems.length === 0) {
        <div class="text-center py-5">
          <span class="fs-1">&#128722;</span>
          <h4 class="mt-3">Your Cart is Empty</h4>
          <p class="text-muted">Browse our products and add items to your cart</p>
          <a routerLink="/products" class="btn btn-success">Browse Products</a>
        </div>
      } @else {
        <div class="row g-4">
          <div class="col-lg-8">
            <div class="card border-0 shadow-sm">
              <div class="card-body">
                @for (item of cartItems; track item.cart_id) {
                  <div class="d-flex align-items-center py-3 border-bottom">
                    <div class="flex-grow-1">
                      <h6 class="fw-bold mb-1">{{ getProduct(item.product_id)?.name || 'Product' }}</h6>
                      <p class="text-muted small mb-0">{{ getProduct(item.product_id)?.category }}</p>
                    </div>
                    <div class="d-flex align-items-center gap-3">
                      <div class="input-group" style="width: 110px;">
                        <button class="btn btn-outline-secondary btn-sm" (click)="updateQuantity(item, item.quantity - 1)">-</button>
                        <input type="number" class="form-control form-control-sm text-center" [value]="item.quantity" min="1" readonly>
                        <button class="btn btn-outline-secondary btn-sm" (click)="updateQuantity(item, item.quantity + 1)">+</button>
                      </div>
                      <span class="fw-bold text-success" style="min-width: 80px; text-align: right;">
                        {{ '$' + ((getProduct(item.product_id)?.price || 0) * item.quantity).toFixed(2) }}
                      </span>
                      <button class="btn btn-outline-danger btn-sm" (click)="removeItem(item.cart_id)">
                        &#128465;
                      </button>
                    </div>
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
                  <span class="text-muted">Subtotal ({{ totalItems }} items)</span>
                  <span class="fw-bold">{{ '$' + getTotal().toFixed(2) }}</span>
                </div>
                <div class="d-flex justify-content-between mb-2">
                  <span class="text-muted">Delivery</span>
                  <span class="text-success fw-bold">Free</span>
                </div>
                <hr>
                <div class="d-flex justify-content-between mb-3">
                  <span class="fw-bold fs-5">Total</span>
                  <span class="fw-bold fs-5 text-success">{{ '$' + getTotal().toFixed(2) }}</span>
                </div>
                <a routerLink="/checkout" class="btn btn-success w-100 py-2 fw-semibold">Proceed to Checkout</a>
                <a routerLink="/products" class="btn btn-outline-success w-100 mt-2">Continue Shopping</a>
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `
})
export class CartComponent implements OnInit {
  cartItems: CartItem[] = [];
  products: Map<number, Product> = new Map();
  loading = true;

  get totalItems(): number {
    return this.cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }

  constructor(
    private cartService: CartService,
    private productService: ProductService,
    private notification: NotificationService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    this.cartService.getCart().subscribe({
      next: (items) => {
        this.cartItems = items;
        this.cdr.detectChanges();
        this.loadProducts();
      },
      error: () => {
        this.cartItems = [];
        this.products.clear();
        this.setLoading(false);
      }
    });
  }

  loadProducts(): void {
    const ids = [...new Set(this.cartItems.map(i => i.product_id))];
    if (ids.length === 0) {
      this.setLoading(false);
      return;
    }

    forkJoin(ids.map(id =>
      this.productService.getProductById(id).pipe(
        timeout(5000),
        catchError(() => of(null))
      )
    )).subscribe({
      next: (products) => {
        this.products.clear();
        products.forEach((product, index) => {
          if (product) {
            this.products.set(ids[index], product);
          }
        });
        this.setLoading(false);
      },
      error: () => this.setLoading(false)
    });
  }

  setLoading(loading: boolean): void {
    this.loading = loading;
    this.cdr.detectChanges();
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

  updateQuantity(item: CartItem, newQty: number): void {
    if (newQty < 1) return;
    this.cartService.updateCartItem(item.cart_id, newQty).subscribe({
      next: () => {
        item.quantity = newQty;
        this.cdr.detectChanges();
      },
      error: () => {
        this.notification.error('Failed to update cart');
        this.cdr.detectChanges();
      }
    });
  }

  removeItem(cartId: number): void {
    this.cartService.removeFromCart(cartId).subscribe({
      next: () => {
        this.cartItems = this.cartItems.filter(i => i.cart_id !== cartId);
        this.products.clear();
        this.notification.success('Item removed from cart');
        this.cdr.detectChanges();
      },
      error: () => {
        this.notification.error('Failed to remove item');
        this.cdr.detectChanges();
      }
    });
  }
}