import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ProductService } from '../../../core/services/product.service';
import { CartService } from '../../../core/services/cart.service';
import { ReviewService } from '../../../core/services/review.service';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';
import { Product } from '../../../core/models/product.model';
import { Review } from '../../../core/models/review.model';
import { StarRatingComponent } from '../../../shared/components/star-rating/star-rating.component';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, StarRatingComponent],
  template: `
    @if (loading) {
      <div class="text-center py-5">
        <div class="spinner-border text-success" role="status"></div>
      </div>
    } @else if (product) {
      <div class="container py-4">
        <nav aria-label="breadcrumb" class="mb-4">
          <ol class="breadcrumb">
            <li class="breadcrumb-item"><a routerLink="/products" class="text-success">Products</a></li>
            <li class="breadcrumb-item active">{{ product.name }}</li>
          </ol>
        </nav>

        <div class="row g-4">
          <div class="col-lg-6">
            <div class="card border-0 shadow-sm">
              <div class="card-body text-center p-5">
                @if (hasProductImage()) {
                  <img class="product-image" [src]="getImageUrl()" [alt]="product.name" />
                } @else {
                  <span style="font-size: 8rem;">&#127807;</span>
                }
                <h4 class="mt-3 text-success">{{ product.category }}</h4>
              </div>
            </div>
          </div>
          <div class="col-lg-6">
            <h2 class="fw-bold">{{ product.name }}</h2>
            <div class="d-flex align-items-center mb-3">
              <app-star-rating [rating]="averageRating" [readonly]="true" />
              <span class="ms-2 text-muted">({{ reviews.length }} reviews)</span>
            </div>
            <h3 class="text-success fw-bold">{{ '$' + product.price.toFixed(2) }}</h3>
            <p class="text-muted my-3">{{ product.description }}</p>
            <p class="mb-3">
              <span class="fw-semibold">Stock:</span>
              @if (product.stock_quantity > 0) {
                <span class="text-success ms-2">In Stock ({{ product.stock_quantity }})</span>
              } @else {
                <span class="text-danger ms-2">Out of Stock</span>
              }
            </p>

            @if (authService.hasRole(['CUSTOMER']) && product.stock_quantity > 0) {
              <div class="d-flex align-items-center gap-3 mb-3">
                <label class="fw-semibold">Quantity:</label>
                <div class="input-group" style="width: 130px;">
                  <button class="btn btn-outline-secondary" (click)="quantity = Math.max(1, quantity - 1)">-</button>
                  <input type="number" class="form-control text-center" [(ngModel)]="quantity" min="1" [max]="product.stock_quantity">
                  <button class="btn btn-outline-secondary" (click)="quantity = Math.min(product.stock_quantity, quantity + 1)">+</button>
                </div>
              </div>
              <button class="btn btn-success btn-lg px-5" (click)="addToCart()" [disabled]="addingToCart">
                @if (addingToCart) {
                  <span class="spinner-border spinner-border-sm me-2"></span>
                }
                Add to Cart
              </button>
            } @else if (!authService.isLoggedIn()) {
              <a routerLink="/login" class="btn btn-success btn-lg px-5">Login to Buy</a>
            } @else {
              <p class="text-muted mb-3">Cart and checkout are available for customer accounts only.</p>
            }
          </div>
        </div>

        <div class="mt-5">
          <h4 class="fw-bold mb-4">Customer Reviews</h4>

          @if (authService.isLoggedIn()) {
            <div class="card border-0 shadow-sm mb-4">
              <div class="card-body">
                <h5 class="card-title">Write a Review</h5>
                <div class="mb-3">
                  <label class="form-label">Rating</label>
                  <app-star-rating [(rating)]="newRating" />
                </div>
                <div class="mb-3">
                  <label class="form-label">Comment</label>
                  <textarea class="form-control" rows="3" [(ngModel)]="newComment" placeholder="Share your experience..."></textarea>
                </div>
                <button class="btn btn-success" (click)="submitReview()" [disabled]="!newRating">Submit Review</button>
              </div>
            </div>
          }

          @if (reviews.length === 0) {
            <p class="text-muted">No reviews yet. Be the first to review!</p>
          } @else {
            @for (review of reviews; track review.id) {
              <div class="card border-0 shadow-sm mb-3">
                <div class="card-body">
                  <div class="d-flex justify-content-between">
                    <div>
                      <app-star-rating [rating]="review.rating" [readonly]="true" />
                      <p class="mt-2 mb-0">{{ review.comment }}</p>
                    </div>
                    <small class="text-muted">{{ review.review_date | date:'mediumDate' }}</small>
                  </div>
                </div>
              </div>
            }
          }
        </div>
      </div>
    }
  `,
  styles: [`
    .product-image {
      max-width: 100%;
      max-height: 420px;
      object-fit: contain;
      border-radius: 1rem;
      background: #f8f9fa;
    }
  `]
})
export class ProductDetailsComponent implements OnInit {
  product: Product | null = null;
  reviews: Review[] = [];
  loading = true;
  quantity = 1;
  newRating = 0;
  newComment = '';
  averageRating = 0;
  addingToCart = false;
  Math = Math;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,
    private reviewService: ReviewService,
    public authService: AuthService,
    private notification: NotificationService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadProduct(id);
    this.loadReviews(id);
  }

  hasProductImage(): boolean {
    return !!this.product?.image_url?.trim();
  }

  getImageUrl(): string {
    return this.product?.image_url?.trim() || '';
  }

  loadProduct(id: number): void {
    this.productService.getProductById(id).subscribe({
      next: (product) => {
        this.product = product;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  loadReviews(productId: number): void {
    this.reviewService.getReviewsByProduct(productId).subscribe({
      next: (reviews) => {
        this.reviews = reviews;
        if (reviews.length > 0) {
          this.averageRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
        }
        this.cdr.detectChanges();
      }
    });
  }

  addToCart(): void {
    if (!this.product || this.addingToCart) return;
    this.addingToCart = true;
    this.cdr.detectChanges();
    this.cartService.addToCart(this.product.id, this.quantity).subscribe({
      next: () => {
        this.notification.success('Added to cart!');
        this.addingToCart = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.notification.error('Failed to add to cart');
        this.addingToCart = false;
        this.cdr.detectChanges();
      }
    });
  }

  submitReview(): void {
    if (this.product && this.newRating) {
      this.reviewService.addReview({
        product_id: this.product.id,
        rating: this.newRating,
        comment: this.newComment
      }).subscribe({
        next: () => {
          this.notification.success('Review submitted!');
          this.newRating = 0;
          this.newComment = '';
          this.loadReviews(this.product!.id);
        },
        error: () => {
          this.notification.error('Failed to submit review');
          this.cdr.detectChanges();
        }
      });
    }
  }
}
