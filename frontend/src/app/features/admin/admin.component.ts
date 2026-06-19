import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { UserService } from '../../core/services/user.service';
import { ProductService } from '../../core/services/product.service';
import { OrderService } from '../../core/services/order.service';
import { SubscriptionService } from '../../core/services/subscription.service';
import { NotificationService } from '../../core/services/notification.service';
import { User } from '../../core/models/user.model';
import { Product } from '../../core/models/product.model';
import { Order } from '../../core/models/order.model';
import { Plan } from '../../core/models/subscription.model';
import { PRODUCT_CATEGORIES } from '../../core/constants/app.constants';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="container py-4">
      <div class="row mb-4">
        <div class="col">
          <h2 class="fw-bold">Admin Dashboard</h2>
          <p class="text-muted">Manage users, products, orders, and plans</p>
        </div>
      </div>

      <ul class="nav nav-tabs mb-4">
        <li class="nav-item">
          <button class="nav-link" [class.active]="activeTab === 'overview'" (click)="activeTab = 'overview'">Overview</button>
        </li>
        <li class="nav-item">
          <button class="nav-link" [class.active]="activeTab === 'users'" (click)="activeTab = 'users'; loadUsers()">Users</button>
        </li>
        <li class="nav-item">
          <button class="nav-link" [class.active]="activeTab === 'products'" (click)="activeTab = 'products'; loadProducts()">Products</button>
        </li>
        <li class="nav-item">
          <button class="nav-link" [class.active]="activeTab === 'orders'" (click)="activeTab = 'orders'; loadOrders()">Orders</button>
        </li>
        <li class="nav-item">
          <button class="nav-link" [class.active]="activeTab === 'plans'" (click)="activeTab = 'plans'; loadPlans()">Plans</button>
        </li>
      </ul>

      @if (activeTab === 'overview') {
        <div class="row g-4 mb-4">
          <div class="col-md-3">
            <div class="card border-0 shadow-sm bg-success text-white">
              <div class="card-body text-center">
                <h2 class="fw-bold">{{ users.length }}</h2>
                <p class="mb-0">Users</p>
              </div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="card border-0 shadow-sm bg-primary text-white">
              <div class="card-body text-center">
                <h2 class="fw-bold">{{ products.length }}</h2>
                <p class="mb-0">Products</p>
              </div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="card border-0 shadow-sm bg-info text-white">
              <div class="card-body text-center">
                <h2 class="fw-bold">{{ orders.length }}</h2>
                <p class="mb-0">Orders</p>
              </div>
            </div>
          </div>
          <div class="col-md-3">
            <div class="card border-0 shadow-sm bg-warning text-white">
              <div class="card-body text-center">
                <h2 class="fw-bold">{{ '$' + totalRevenue.toFixed(2) }}</h2>
                <p class="mb-0">Revenue</p>
              </div>
            </div>
          </div>
        </div>

        <div class="row g-4">
          <div class="col-md-4">
            <div class="card border-0 shadow-sm text-center p-4">
              <h6 class="text-muted">Customers</h6>
              <h3 class="text-success fw-bold">{{ getRoleCount('CUSTOMER') }}</h3>
            </div>
          </div>
          <div class="col-md-4">
            <div class="card border-0 shadow-sm text-center p-4">
              <h6 class="text-muted">Managers</h6>
              <h3 class="text-primary fw-bold">{{ getRoleCount('MANAGER') }}</h3>
            </div>
          </div>
          <div class="col-md-4">
            <div class="card border-0 shadow-sm text-center p-4">
              <h6 class="text-muted">Admins</h6>
              <h3 class="text-warning fw-bold">{{ getRoleCount('ADMIN') }}</h3>
            </div>
          </div>
        </div>
      }

      @if (activeTab === 'users') {
        <div class="card border-0 shadow-sm">
          <div class="card-body">
            <div class="table-responsive">
              <table class="table table-hover">
                <thead class="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  @for (user of users; track user.id) {
                    <tr>
                      <td>{{ user.id }}</td>
                      <td class="fw-semibold">{{ user.name }}</td>
                      <td>{{ user.email }}</td>
                      <td>
                        <select class="form-select form-select-sm" style="width: auto"
                          [ngModel]="user.role"
                          (ngModelChange)="updateRole(user.id, $any($event))">
                          <option value="CUSTOMER">Customer</option>
                          <option value="MANAGER">Manager</option>
                          <option value="ADMIN">Admin</option>
                        </select>
                      </td>
                      <td>
                        <span class="badge" [ngClass]="user.status ? 'bg-success' : 'bg-secondary'">
                          {{ user.status ? 'Active' : 'Inactive' }}
                        </span>
                      </td>
                      <td>
                        <button class="btn btn-sm" [ngClass]="user.status ? 'btn-outline-warning' : 'btn-outline-success'"
                          (click)="toggleStatus(user.id, !user.status)">
                          {{ user.status ? 'Deactivate' : 'Activate' }}
                        </button>
                      </td>
                    </tr>
                  } @empty {
                    <tr><td colspan="6" class="text-center text-muted py-3">No users found</td></tr>
                  }
                </tbody>
              </table>
            </div>
          </div>
        </div>
      }

      @if (activeTab === 'products') {
        <div class="row g-4">
          <div class="col-lg-5">
            <div class="card border-0 shadow-sm">
              <div class="card-header bg-white">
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
                      <input type="number" class="form-control" formControlName="price" step="0.01">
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
                      <input type="number" class="form-control" formControlName="stock_quantity">
                    </div>
                  </div>
                  <div class="mb-3">
                    <label class="form-label">Image URL</label>
                    <input type="text" class="form-control" formControlName="image_url" placeholder="https://...">
                  </div>
                  <div class="d-flex gap-2">
                    <button type="submit" class="btn btn-success" [disabled]="productForm.invalid">
                      {{ editingProduct ? 'Update' : 'Add' }} Product
                    </button>
                    @if (editingProduct) {
                      <button type="button" class="btn btn-outline-secondary" (click)="cancelEdit()">Cancel</button>
                    }
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div class="col-lg-7">
            <div class="card border-0 shadow-sm">
              <div class="card-header bg-white">
                <h5 class="fw-bold mb-0">All Products</h5>
              </div>
              <div class="card-body">
                <div class="table-responsive">
                  <table class="table table-hover">
                    <thead class="table-light">
                      <tr>
                        <th>Image</th>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Actions</th>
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
                          <td>{{ product.id }}</td>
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
                        <tr><td colspan="7" class="text-center text-muted py-3">No products</td></tr>
                      }
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      }

      @if (activeTab === 'orders') {
        <div class="card border-0 shadow-sm">
          <div class="card-body">
            <div class="table-responsive">
              <table class="table table-hover">
                <thead class="table-light">
                  <tr>
                    <th>Order ID</th>
                    <th>Customer ID</th>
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
                      <td>{{ order.user_id }}</td>
                      <td>{{ order.order_date | date:'medium' }}</td>
                      <td class="text-success fw-bold">{{ '$' + order.final_amount.toFixed(2) }}</td>
                      <td>
                        <select class="form-select form-select-sm" style="width: auto"
                          [ngModel]="order.status"
                          (ngModelChange)="updateOrderStatus(order.id, $any($event))">
                          <option value="PENDING">Pending</option>
                          <option value="SHIPPED">Shipped</option>
                          <option value="DELIVERED">Delivered</option>
                          <option value="CANCELLED">Cancelled</option>
                        </select>
                      </td>
                      <td>
                        <a [routerLink]="['/orders', order.id]" class="btn btn-outline-success btn-sm">View</a>
                      </td>
                    </tr>
                  } @empty {
                    <tr><td colspan="6" class="text-center text-muted py-3">No orders</td></tr>
                  }
                </tbody>
              </table>
            </div>
          </div>
        </div>
      }

      @if (activeTab === 'plans') {
        <div class="row g-4">
          <div class="col-lg-5">
            <div class="card border-0 shadow-sm">
              <div class="card-header bg-white">
                <h5 class="fw-bold mb-0">{{ editingPlan ? 'Edit Plan' : 'Add Plan' }}</h5>
              </div>
              <div class="card-body">
                <form [formGroup]="planForm" (ngSubmit)="savePlan()">
                  <div class="mb-3">
                    <label class="form-label">Plan Name</label>
                    <input type="text" class="form-control" formControlName="name" placeholder="e.g. Monthly Premium">
                  </div>
                  <div class="mb-3">
                    <label class="form-label">Description</label>
                    <textarea class="form-control" formControlName="description" rows="3" placeholder="Plan description"></textarea>
                  </div>
                  <div class="row g-3 mb-3">
                    <div class="col-md-6">
                      <label class="form-label">Price ($)</label>
                      <input type="number" class="form-control" formControlName="price" step="0.01">
                    </div>
                    <div class="col-md-6">
                      <label class="form-label">Duration (days)</label>
                      <input type="number" class="form-control" formControlName="duration">
                    </div>
                  </div>
                  <div class="d-flex gap-2">
                    <button type="submit" class="btn btn-success" [disabled]="planForm.invalid">
                      {{ editingPlan ? 'Update' : 'Add' }} Plan
                    </button>
                    @if (editingPlan) {
                      <button type="button" class="btn btn-outline-secondary" (click)="cancelEditPlan()">Cancel</button>
                    }
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div class="col-lg-7">
            <div class="row g-4">
              @for (plan of plans; track plan.id) {
                <div class="col-md-6">
                  <div class="card border-0 shadow-sm h-100">
                    <div class="card-body">
                      <div class="d-flex justify-content-between align-items-start">
                        <div>
                          <h5 class="fw-bold text-success">{{ plan.name }}</h5>
                          <h3 class="my-2">{{ '$' + plan.price.toFixed(2) }}</h3>
                          <p class="text-muted mb-1">{{ plan.duration }} Days Access</p>
                          <p class="small">{{ plan.description }}</p>
                        </div>
                      </div>
                      <div class="d-flex gap-2 mt-3">
                        <button class="btn btn-outline-primary btn-sm" (click)="editPlan(plan)">Edit</button>
                        <button class="btn btn-outline-danger btn-sm" (click)="deletePlan(plan.id)">Delete</button>
                      </div>
                    </div>
                  </div>
                </div>
              } @empty {
                <div class="col-12">
                  <div class="card border-0 shadow-sm">
                    <div class="card-body text-center text-muted py-4">No plans created yet</div>
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
      }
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
export class AdminComponent implements OnInit {
  users: User[] = [];
  products: Product[] = [];
  orders: Order[] = [];
  plans: Plan[] = [];
  categories = PRODUCT_CATEGORIES;
  activeTab = 'overview';
  totalRevenue = 0;

  productForm: FormGroup;
  planForm: FormGroup;
  editingProduct: Product | null = null;
  editingPlan: Plan | null = null;

  constructor(
    private userService: UserService,
    private productService: ProductService,
    private orderService: OrderService,
    private subscriptionService: SubscriptionService,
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

    this.planForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      price: [0, [Validators.required, Validators.min(0.01)]],
      duration: [30, [Validators.required, Validators.min(1)]]
    });
  }

  ngOnInit(): void {
    this.loadUsers();
    this.loadProducts();
    this.loadOrders();
    this.loadPlans();
  }

  loadUsers(): void {
    this.userService.getAllUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Failed to load users:', err)
    });
  }

  loadProducts(): void {
    this.productService.getAllProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Failed to load products:', err)
    });
  }

  loadOrders(): void {
    this.orderService.getOrders().subscribe({
      next: (orders) => {
        this.orders = orders;
        this.totalRevenue = orders.reduce((sum, o) => sum + o.final_amount, 0);
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Failed to load orders:', err)
    });
  }

  loadPlans(): void {
    this.subscriptionService.getPlans().subscribe({
      next: (plans) => {
        this.plans = plans;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Failed to load plans:', err)
    });
  }

  getRoleCount(role: string): number {
    return this.users.filter(u => u.role === role).length;
  }

  hasProductImage(product: Product): boolean {
    return !!product.image_url?.trim();
  }

  getImageUrl(product: Product): string {
    return product.image_url?.trim() || '';
  }

  updateRole(userId: number, role: string): void {
    this.userService.updateUserRole(userId, role).subscribe({
      next: () => this.notification.success('Role updated'),
      error: () => this.notification.error('Failed to update role')
    });
  }

  toggleStatus(userId: number, status: boolean): void {
    this.userService.updateUserStatus(userId, status).subscribe({
      next: () => {
        this.notification.success('Status updated');
        this.loadUsers();
      },
      error: () => this.notification.error('Failed to update status')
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

  savePlan(): void {
    if (this.planForm.invalid) return;
    if (this.editingPlan) {
      this.subscriptionService.updatePlan(this.editingPlan.id, this.planForm.value).subscribe({
        next: () => {
          this.notification.success('Plan updated!');
          this.cancelEditPlan();
          this.loadPlans();
        },
        error: () => this.notification.error('Failed to update plan')
      });
    } else {
      this.subscriptionService.createPlan(this.planForm.value).subscribe({
        next: () => {
          this.notification.success('Plan added!');
          this.planForm.reset({ duration: 30, price: 0 });
          this.loadPlans();
        },
        error: () => this.notification.error('Failed to add plan')
      });
    }
  }

  editPlan(plan: Plan): void {
    this.editingPlan = plan;
    this.planForm.patchValue({
      name: plan.name,
      description: plan.description || '',
      price: plan.price,
      duration: plan.duration
    });
  }

  cancelEditPlan(): void {
    this.editingPlan = null;
    this.planForm.reset({ duration: 30, price: 0 });
  }

  deletePlan(id: number): void {
    this.subscriptionService.deletePlan(id).subscribe({
      next: () => {
        this.notification.success('Plan deleted');
        this.loadPlans();
      },
      error: () => this.notification.error('Failed to delete plan')
    });
  }

  updateOrderStatus(orderId: number, status: string): void {
    this.orderService.updateOrderStatus(orderId, status).subscribe({
      next: () => this.notification.success('Order status updated'),
      error: () => this.notification.error('Failed to update order')
    });
  }
}
