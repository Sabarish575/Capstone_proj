import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { SubscriptionService } from '../../core/services/subscription.service';
import { Product } from '../../core/models/product.model';
import { Plan } from '../../core/models/subscription.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="hero-section bg-success text-white py-5">
      <div class="container py-5">
        <div class="row align-items-center">
          <div class="col-lg-6 mb-4 mb-lg-0">
            <h1 class="display-4 fw-bold">Eat Healthy, Live Healthy</h1>
            <p class="lead mb-4">Discover delicious organic meals crafted for your wellness. From breakfast to dinner, we've got you covered.</p>
            <div class="d-flex gap-3">
              <a routerLink="/products" class="btn btn-light btn-lg px-4">Explore Menu</a>
              <a routerLink="/subscriptions" class="btn btn-outline-light btn-lg px-4">View Plans</a>
            </div>
          </div>
          <div class="col-lg-6 text-center">
            <span style="font-size: 10rem;">&#127807;</span>
          </div>
        </div>
      </div>
    </section>

    <section class="py-5">
      <div class="container">
        <div class="row mb-4">
          <div class="col text-center">
            <h2 class="fw-bold">Featured Products</h2>
            <p class="text-muted">Our most popular healthy meals</p>
          </div>
        </div>
        <div class="row g-4">
          @for (product of featuredProducts; track product.id) {
            <div class="col-md-6 col-lg-4">
              <div class="card h-100 border-0 shadow-sm product-card">
                @if (hasProductImage(product)) {
                  <img class="product-image" [src]="getImageUrl(product)" [alt]="product.name" loading="lazy" />
                }
                <div class="card-body">
                  <div class="d-flex justify-content-between mb-2">
                    <span class="badge bg-success-subtle text-success">{{ product.category }}</span>
                    <span class="fw-bold text-success fs-5">{{ '$' + product.price.toFixed(2) }}</span>
                  </div>
                  <h5 class="card-title fw-bold">{{ product.name }}</h5>
                  <p class="card-text text-muted small">{{ product.description }}</p>
                </div>
                <div class="card-footer bg-transparent border-0 pb-3">
                  <a [routerLink]="['/products', product.id]" class="btn btn-outline-success w-100">View Details</a>
                </div>
              </div>
            </div>
          }
        </div>
        <div class="text-center mt-4">
          <a routerLink="/products" class="btn btn-success px-4">View All Products</a>
        </div>
      </div>
    </section>

    <section class="py-5 bg-light">
      <div class="container">
        <div class="row mb-4">
          <div class="col text-center">
            <h2 class="fw-bold">Subscription Plans</h2>
            <p class="text-muted">Subscribe and save on healthy meals</p>
          </div>
        </div>
        <div class="row g-4 justify-content-center">
          @for (plan of plans; track plan.id) {
            <div class="col-md-4">
              <div class="card h-100 border-0 shadow-sm text-center plan-card">
                <div class="card-body p-4">
                  <h5 class="card-title fw-bold text-success">{{ plan.name }}</h5>
                  <div class="display-6 fw-bold my-3">{{ '$' + plan.price.toFixed(2) }}</div>
                  <p class="text-muted">{{ plan.duration }} Days Access</p>
                  <p class="small">{{ plan.description }}</p>
                  <a routerLink="/subscriptions" class="btn btn-success w-100">Subscribe Now</a>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <section class="py-5">
      <div class="container">
        <div class="row mb-4">
          <div class="col text-center">
            <h2 class="fw-bold">Why Choose Us?</h2>
          </div>
        </div>
        <div class="row g-4">
          <div class="col-md-4">
            <div class="card h-100 border-0 shadow-sm text-center p-4">
              <span class="fs-1 mb-3">&#129382;</span>
              <h5 class="fw-bold">100% Organic</h5>
              <p class="text-muted">All ingredients are sourced from certified organic farms.</p>
            </div>
          </div>
          <div class="col-md-4">
            <div class="card h-100 border-0 shadow-sm text-center p-4">
              <span class="fs-1 mb-3">&#128666;</span>
              <h5 class="fw-bold">Fast Delivery</h5>
              <p class="text-muted">Fresh meals delivered to your doorstep within hours.</p>
            </div>
          </div>
          <div class="col-md-4">
            <div class="card h-100 border-0 shadow-sm text-center p-4">
              <span class="fs-1 mb-3">&#11088;</span>
              <h5 class="fw-bold">Top Rated</h5>
              <p class="text-muted">Thousands of satisfied customers trust our service.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-5 bg-light">
      <div class="container">
        <div class="row mb-4">
          <div class="col text-center">
            <h2 class="fw-bold">What Our Customers Say</h2>
          </div>
        </div>
        <div class="row g-4">
          <div class="col-md-4">
            <div class="card border-0 shadow-sm p-4">
              <div class="text-warning mb-2">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p class="text-muted">"Amazing quality meals! I've been subscribing for 3 months and feel more energetic than ever."</p>
              <div class="fw-bold">- Sarah Johnson</div>
            </div>
          </div>
          <div class="col-md-4">
            <div class="card border-0 shadow-sm p-4">
              <div class="text-warning mb-2">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p class="text-muted">"Best healthy food platform I've used. The organic products are always fresh and delicious."</p>
              <div class="fw-bold">- Mike Chen</div>
            </div>
          </div>
          <div class="col-md-4">
            <div class="card border-0 shadow-sm p-4">
              <div class="text-warning mb-2">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p class="text-muted">"Great variety and reasonable prices. Perfect for office workers who want to eat healthy."</p>
              <div class="fw-bold">- Emily Davis</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero-section {
      background: linear-gradient(135deg, #28a745 0%, #218838 100%);
    }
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
    .plan-card:hover {
      transform: translateY(-5px);
      transition: transform 0.3s ease;
    }
  `]
})
export class HomeComponent implements OnInit {
  featuredProducts: Product[] = [];
  plans: Plan[] = [];

  constructor(
    private productService: ProductService,
    private subscriptionService: SubscriptionService
  ) {}

  ngOnInit(): void {
    this.productService.getAllProducts().subscribe({
      next: (products) => this.featuredProducts = products.slice(0, 6),
      error: (err) => console.error('Failed to load featured products:', err)
    });
    this.subscriptionService.getPlans().subscribe({
      next: (plans) => this.plans = plans,
      error: (err) => console.error('Failed to load plans:', err)
    });
  }

  hasProductImage(product: Product): boolean {
    return !!product.image_url?.trim();
  }

  getImageUrl(product: Product): string {
    return product.image_url?.trim() || '';
  }
}
