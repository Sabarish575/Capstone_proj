import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <footer class="bg-dark text-light py-5 mt-auto">
      <div class="container">
        <div class="row g-4">
          <div class="col-lg-4 col-md-6">
            <h5 class="fw-bold mb-3">
              <span class="text-success me-2">&#127807;</span>HealthyFood
            </h5>
            <p class="text-muted">
              Your trusted platform for healthy meals and organic products.
              Eat well, live well.
            </p>
          </div>
          <div class="col-lg-2 col-md-6">
            <h6 class="fw-bold mb-3">Quick Links</h6>
            <ul class="list-unstyled">
              <li class="mb-2"><a routerLink="/" class="text-muted text-decoration-none">Home</a></li>
              <li class="mb-2"><a routerLink="/products" class="text-muted text-decoration-none">Products</a></li>
              <li class="mb-2"><a routerLink="/subscriptions" class="text-muted text-decoration-none">Subscriptions</a></li>
            </ul>
          </div>
          <div class="col-lg-3 col-md-6">
            <h6 class="fw-bold mb-3">Categories</h6>
            <ul class="list-unstyled">
              <li class="mb-2"><span class="text-muted">Breakfast</span></li>
              <li class="mb-2"><span class="text-muted">Lunch</span></li>
              <li class="mb-2"><span class="text-muted">Dinner</span></li>
              <li class="mb-2"><span class="text-muted">Organic Products</span></li>
            </ul>
          </div>
          <div class="col-lg-3 col-md-6">
            <h6 class="fw-bold mb-3">Contact Us</h6>
            <ul class="list-unstyled text-muted">
              <li class="mb-2">&#128205; 123 Healthy Street, Food City</li>
              <li class="mb-2">&#128222; +1 (555) 123-4567</li>
              <li class="mb-2">&#128231; info&#64;healthyfood.com</li>
            </ul>
          </div>
        </div>
        <hr class="my-4 border-secondary">
        <div class="row align-items-center">
          <div class="col-md-6 text-center text-md-start">
            <small class="text-muted">&copy; 2026 HealthyFood Platform. All rights reserved.</small>
          </div>
          <div class="col-md-6 text-center text-md-end">
            <a href="#" class="text-muted text-decoration-none me-3">Privacy Policy</a>
            <a href="#" class="text-muted text-decoration-none">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {}
