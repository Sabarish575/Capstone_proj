import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { OrderService } from '../../core/services/order.service';
import { ReviewService } from '../../core/services/review.service';
import { NotificationService } from '../../core/services/notification.service';
import { Product } from '../../core/models/product.model';
import { Order } from '../../core/models/order.model';
import { Review } from '../../core/models/review.model';
import { PRODUCT_CATEGORIES } from '../../core/constants/app.constants';

@Component({
  selector: 'app-manager',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="container py-4">
      <div class="row mb-4">
        <div class="col">
          <h2 class="fw-bold">Manager Dashboard</h2>
          <p class="text-muted">Manage products and monitor orders</p>
        </div>
      </div>

      <div class="row g-4 mb-4">
        <div class="col-md-3">
          <div class="card border-0 shadow-sm bg-success text-white">
            <div class="card-body text-center">
              <h2 class="fw-bold">{{ products.length }}</h2>
              <p class="mb-0">Products</p>
            </div>
          </div>
        </div>
        <div class="col-md-3">
          <div class="card border-0 shadow-sm bg-primary text-white">
            <div class="card-body text-center">
              <h2 class="fw-bold">{{ orders.length }}</h2>
              <p class="mb-0">Orders</p>
            </div>
          </div>
        </div>
        <div class="col-md-3">
          <div class="card border-0 shadow-sm bg-info text-white">
            <div class="card-body text-center">
              <h2 class="fw-bold">{{ reviews.length }}</h2>
              <p class="mb-0">Reviews</p>
            </div>
          </div>
        </div>
        <div class="col-md-3">
          <div class="card border-0 shadow-sm bg-warning text-white">
            <div class="card-body text-center">
              <h2 class="fw-bold">{{ pendingOrders }}</h2>
              <p class="mb-0">Pending Orders</p>
            </div>
          </div>
        </div>
      </div>

      <div class="row g-4">
        <div class="col-lg-6">
          <div class="card border-0 shadow-sm">
            <div class="card-header bg-white d-flex justify-content-between">
              <h5 class="fw-bold mb-0">{{ editingProduct ? 'Edit Product' : 'Add Product' }}</h5>
            </div>
            <div class="card-body">
              <form [formGroup]="productForm" (ngSubmit)="saveProduct()">
                <div class="mb-3">
                  <label class="form-label">Product Name</label>
                  <input type="text" class="form-control" formControlName="name" placeholder="Product name">
                </div>
                <div class="mb-3">
                  <label class="form-label">Description</label>
                  <textarea class="form-control" formControlName="description" rows="2" placeholder="Description"></textarea>
                </div>
                <div class="row g-3 mb-3">
                  <div class="col-md-4">
                    <label class="form-label">Price</label>
                    <input type="number" class="form-control" formControlName="price" step="0.01" placeholder="9.99">
                  </div>
                  <div class="col-md-4">
                    <label class="form-label">Category</label>
                    <select class="form-select" formControlName="category">
                      @for (cat of categories; track cat) {
                        <option [value]="cat">{{ cat }}</option>
                      }
                    </select>
                  </div>
                  <div class="col-md-4">
                    <label class="form-label">Stock</label>
                    <input type="number" class="form-control" formControlName="stock_quantity" placeholder="10">
                  </div>
                </div>
                <div class="mb-3">
                  <label class="form-label">Image URL</label>
                  <input type="text" class="form-control" formControlName="image_url" placeholder="https://...">
                </div>
                <div class="d-flex gap-2">
                  <button type="submit" class="btn btn-success" [disabled]="productForm.invalid">
                    {{ editingProduct ? 'Update Product' : 'Add Product' }}
                  </button>
                  @if (editingProduct) {
                    <button type="button" class="btn btn-outline-secondary" (click)="cancelEdit()">Cancel</button>
                  }
                </div>
              </form>
            </div>
          </div>
        </div>

        <div class="col-lg-6">
          <div class="card border-0 shadow-sm">
            <div class="card-header bg-white">
              <h5 class="fw-bold mb-0">Order Monitoring</h5>
            </div>
            <div class="card-body">
              @for (order of orders.slice(0, 5); track order.id) {
                <div class="d-flex justify-content-between align-items-center py-2 border-bottom">
                  <div>
                    <span class="fw-semibold">#{{ order.id }}</span>
                    <span class="text-muted ms-2 small">{{ order.order_date | date:'short' }}</span>
                  </div>
                  <div class="d-flex align-items-center gap-2">
                    <select class="form-select form-select-sm" style="width: auto"
                      [ngModel]="order.status"
                      (ngModelChange)="updateOrderStatus(order.id, $any($event))">
                      <option value="PENDING">Pending</option>
                      <option value="SHIPPED">Shipped</option>
                      <option value="DELIVERED">Delivered</option>
                      <option value="CANCELLED">Cancelled</option>
                    </select>
                    <span class="fw-bold text-success">{{ '$' + order.final_amount.toFixed(2) }}</span>
                  </div>
                </div>
              } @empty {
                <p class="text-muted text-center py-3">No orders yet</p>
              }
            </div>
          </div>
        </div>
      </div>

      <div class="row mt-4">
        <div class="col-12">
          <div class="card border-0 shadow-sm">
            <div class="card-header bg-white">
              <h5 class="fw-bold mb-0">All Products</h5>
            </div>
            <div class="card-body">
              <div class="table-responsive" style="max-height: 400px; overflow-y: auto;">
                <table class="table table-hover">
                  <thead class="table-light" style="position: sticky; top: 0; z-index: 1;">
                    <tr>
                      <th style="min-width: 80px;">Image</th>
                      <th style="min-width: 150px;">Name</th>
                      <th style="min-width: 120px;">Category</th>
                      <th style="min-width: 100px;">Price</th>
                      <th style="min-width: 80px;">Stock</th>
                      <th style="min-width: 150px;">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (product of products; track product.id) {
                      <tr>
                        <td>
                          @if (hasProductImage(product)) {
                            <img class="product-thumb" [src]="getImageUrl(product)" [alt]="product.name" />
                          }
                        </td>
                        <td class="fw-semibold">{{ product.name }}</td>
                        <td><span class="badge bg-success-subtle text-success">{{ product.category }}</span></td>
                        <td>{{ '$' + product.price.toFixed(2) }}</td>
                        <td>{{ product.stock_quantity }}</td>
                        <td>
                          <button class="btn btn-outline-primary btn-sm me-1" (click)="editProduct(product)">Edit</button>
                          <button class="btn btn-outline-danger btn-sm" (click)="deleteProduct(product.id)">Delete</button>
                        </td>
                      </tr>
                    } @empty {
                      <tr><td colspan="6" class="text-center text-muted py-3">No products</td></tr>
                    }
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .product-thumb {
      width: 56px;
      height: 56px;
      object-fit: cover;
      border-radius: 0.5rem;
      background: #f8f9fa;
    }
  `]
})
export class ManagerComponent implements OnInit {
  products: Product[] = [];
  orders: Order[] = [];
  reviews: Review[] = [];
  categories = PRODUCT_CATEGORIES;
  productForm: FormGroup;
  pendingOrders = 0;
  editingProduct: Product | null = null;

  constructor(
    private productService: ProductService,
    private orderService: OrderService,
    private reviewService: ReviewService,
    private notification: NotificationService,
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef
  ) {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      price: [0, [Validators.required, Validators.min(0.01)]],
      category: ['Breakfast', Validators.required],
      stock_quantity: [0, [Validators.required, Validators.min(0)]],
      image_url: ['']
    });
  }

  ngOnInit(): void {
    this.loadProducts();
    this.loadOrders();
    this.loadReviews();
  }

  hasProductImage(product: Product): boolean {
    return !!product.image_url?.trim();
  }

  getImageUrl(product: Product): string {
    return product.image_url?.trim() || '';
  }

  loadProducts(): void {
    this.productService.getAllProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load products:', err);
      }
    });
  }

  loadOrders(): void {
    this.orderService.getOrders().subscribe({
      next: (orders) => {
        this.orders = orders;
        this.pendingOrders = orders.filter(o => o.status === 'PENDING').length;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load orders:', err);
      }
    });
  }

  loadReviews(): void {
    this.reviewService.getAllReviews().subscribe({
      next: (reviews) => {
        this.reviews = reviews;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load reviews:', err);
      }
    });
  }

  saveProduct(): void {
    if (this.productForm.invalid) return;
    if (this.editingProduct) {
      this.productService.updateProduct(this.editingProduct.id, this.productForm.value).subscribe({
        next: () => {
          this.notification.success('Product updated!');
          this.cancelEdit();
          this.loadProducts();
        },
        error: () => this.notification.error('Failed to update product')
      });
    } else {
      this.productService.createProduct(this.productForm.value).subscribe({
        next: () => {
          this.notification.success('Product added!');
          this.productForm.reset({ category: 'Breakfast', stock_quantity: 0, price: 0, image_url: '' });
          this.loadProducts();
        },
        error: () => this.notification.error('Failed to add product')
      });
    }
  }

  editProduct(product: Product): void {
    this.editingProduct = product;
    this.productForm.patchValue({
      name: product.name,
      description: product.description || '',
      price: product.price,
      category: product.category || 'Breakfast',
      stock_quantity: product.stock_quantity,
      image_url: product.image_url || ''
    });
  }

  cancelEdit(): void {
    this.editingProduct = null;
    this.productForm.reset({ category: 'Breakfast', stock_quantity: 0, price: 0, image_url: '' });
  }

  deleteProduct(id: number): void {
    this.productService.deleteProduct(id).subscribe({
      next: () => {
        this.notification.success('Product deleted');
        this.loadProducts();
      },
      error: () => this.notification.error('Failed to delete product')
    });
  }

  updateOrderStatus(orderId: number, status: string): void {
    this.orderService.updateOrderStatus(orderId, status).subscribe({
      next: () => this.notification.success('Order status updated'),
      error: () => this.notification.error('Failed to update order')
    });
  }
}
