import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../../core/services/product.service';
import { CartService } from '../../../core/services/cart.service';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';
import { Product } from '../../../core/models/product.model';
import { PRODUCT_CATEGORIES } from '../../../core/constants/app.constants';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="container py-4">
      <div class="row mb-4">
        <div class="col">
          <h2 class="fw-bold">Our Products</h2>
          <p class="text-muted">Discover healthy meals for every occasion</p>
        </div>
      </div>

      <div class="row g-3 mb-4">
        <div class="col-md-6">
          <div class="input-group">
            <span class="input-group-text bg-white border-end-0">&#128269;</span>
            <input
              type="text"
              class="form-control border-start-0"
              placeholder="Search products..."
              [(ngModel)]="searchTerm"
              (input)="filterProducts()">
          </div>
        </div>
        <div class="col-md-3">
          <select class="form-select" [(ngModel)]="selectedCategory" (change)="filterProducts()">
            <option value="">All Categories</option>
            @for (cat of categories; track cat) {
              <option [value]="cat">{{ cat }}</option>
            }
          </select>
        </div>
        <div class="col-md-3">
          <select class="form-select" [(ngModel)]="sortBy" (change)="filterProducts()">
            <option value="">Sort By</option>
            <option value="name">Name</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      @if (loading) {
        <div class="text-center py-5">
          <div class="spinner-border text-success" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
        </div>
      } @else if (filteredProducts.length === 0) {
        <div class="text-center py-5">
          <span class="fs-1">&#128269;</span>
          <h4 class="mt-3">No Products Found</h4>
          <p class="text-muted">Try adjusting your search or filter criteria</p>
        </div>
      } @else {
        <div class="row g-4">
          @for (product of paginatedProducts; track product.id) {
            <div class="col-md-6 col-lg-4">
              <div class="card h-100 border-0 shadow-sm product-card">
                @if (hasProductImage(product)) {
                  <img class="product-image" [src]="getImageUrl(product)" [alt]="product.name" loading="lazy" />
                }
                <div class="card-body">
                  <div class="d-flex justify-content-between mb-2">
                    <span class="badge bg-success-subtle text-success">{{ product.category || 'General' }}</span>
                    <span class="fw-bold text-success fs-5">{{ '$' + product.price.toFixed(2) }}</span>
                  </div>
                  <h5 class="card-title fw-bold">{{ product.name }}</h5>
                  <p class="card-text text-muted small">{{ product.description }}</p>
                  <p class="small text-muted">Stock: {{ product.stock_quantity }}</p>
                </div>
                <div class="card-footer bg-transparent border-0 pb-3 d-flex gap-2">
                  <a [routerLink]="['/products', product.id]" class="btn btn-outline-success flex-fill">View Details</a>
                    @if (authService.hasRole(['CUSTOMER'])) {
                    <button class="btn btn-success flex-fill" (click)="addToCart(product)" [disabled]="addingProductId === product.id">
                      @if (addingProductId === product.id) {
                        <span class="spinner-border spinner-border-sm me-2"></span>
                      }
                      Add to Cart
                    </button>
                  }
                </div>
              </div>
            </div>
          }
        </div>

        @if (totalPages > 1) {
          <nav class="mt-4">
            <ul class="pagination justify-content-center">
              <li class="page-item" [class.disabled]="currentPage === 1">
                <button class="page-link" (click)="goToPage(currentPage - 1)">Previous</button>
              </li>
              @for (page of getPageNumbers(); track page) {
                <li class="page-item" [class.active]="page === currentPage">
                  <button class="page-link" (click)="goToPage(page)">{{ page }}</button>
                </li>
              }
              <li class="page-item" [class.disabled]="currentPage === totalPages">
                <button class="page-link" (click)="goToPage(currentPage + 1)">Next</button>
              </li>
            </ul>
          </nav>
        }
      }
    </div>
  `,
  styles: [`
    .product-card:hover {
      transform: translateY(-5px);
      transition: transform 0.3s ease;
    }
    .product-image {
      width: 100%;
      height: 220px;
      object-fit: cover;
      display: block;
      background: #f8f9fa;
    }
  `]
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  paginatedProducts: Product[] = [];
  categories = PRODUCT_CATEGORIES;
  searchTerm = '';
  selectedCategory = '';
  sortBy = '';
  currentPage = 1;
  itemsPerPage = 9;
  totalPages = 1;
  loading = true;
  addingProductId: number | null = null;

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    public authService: AuthService,
    private notification: NotificationService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.productService.getAllProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.filterProducts();
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load products:', err);
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  filterProducts(): void {
    let result = [...this.products];

    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(term) ||
        (p.description && p.description.toLowerCase().includes(term))
      );
    }

    if (this.selectedCategory) {
      result = result.filter(p => p.category === this.selectedCategory);
    }

    if (this.sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (this.sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (this.sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    }

    this.filteredProducts = result;
    this.totalPages = Math.ceil(this.filteredProducts.length / this.itemsPerPage);
    this.currentPage = 1;
    this.updatePagination();
  }

  updatePagination(): void {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    this.paginatedProducts = this.filteredProducts.slice(start, start + this.itemsPerPage);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePagination();
    }
  }

  getPageNumbers(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  hasProductImage(product: Product): boolean {
    return !!product.image_url?.trim();
  }

  getImageUrl(product: Product): string {
    return product.image_url?.trim() || '';
  }

  addToCart(product: Product): void {
    this.addingProductId = product.id;
    this.cdr.detectChanges();
    this.cartService.addToCart(product.id, 1).subscribe({
      next: () => {
        this.notification.success(`${product.name} added to cart!`);
        this.addingProductId = null;
        this.cdr.detectChanges();
      },
      error: () => {
        this.notification.error('Failed to add to cart');
        this.addingProductId = null;
        this.cdr.detectChanges();
      }
    });
  }
}
