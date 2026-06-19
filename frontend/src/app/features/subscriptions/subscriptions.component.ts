import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SubscriptionService } from '../../core/services/subscription.service';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/notification.service';
import { Plan, Subscription } from '../../core/models/subscription.model';

@Component({
  selector: 'app-subscriptions',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container py-4">
      <div class="text-center mb-5">
        <h2 class="fw-bold">Subscription Plans</h2>
        <p class="text-muted">Choose a plan that fits your healthy eating goals</p>
      </div>

      @if (loadingPlans) {
        <div class="text-center py-5">
          <div class="spinner-border text-success" role="status"></div>
        </div>
      } @else if (authService.isLoggedIn() && !authService.hasRole(['CUSTOMER'])) {
        <div class="alert alert-info text-center">
          <h4 class="fw-bold mb-2">Customer Plans</h4>
          <p class="mb-0">Subscription plans are available for customer accounts only.</p>
        </div>
      } @else {
        <div class="row g-4 justify-content-center mb-5">
          @for (plan of plans; track plan.id) {
            <div class="col-md-4">
              <div class="card h-100 border-0 shadow-sm text-center plan-card">
                <div class="card-body p-4">
                  <h4 class="card-title fw-bold text-success">{{ plan.name }}</h4>
                  <div class="display-4 fw-bold my-3 text-dark">{{ '$' + plan.price.toFixed(2) }}</div>
                  <p class="text-muted">{{ plan.duration }} Days Access</p>
                  <p class="mb-4">{{ plan.description }}</p>
                  <button
                    class="btn btn-lg w-100"
                    [class.btn-success]="!hasActivePlan(plan.name)"
                    [class.btn-secondary]="hasActivePlan(plan.name)"
                    [disabled]="subscribing || hasActivePlan(plan.name)"
                    (click)="subscribe(plan)">
                    @if (subscribing && selectedPlanId === plan.id) {
                      <span class="spinner-border spinner-border-sm me-2"></span>
                    }
                    @if (hasActivePlan(plan.name)) {
                      Active
                    } @else {
                      Subscribe Now
                    }
                  </button>
                </div>
              </div>
            </div>
          }
        </div>

        @if (authService.isLoggedIn() && activeSubscriptions.length > 0) {
          <div class="mt-5">
            <h4 class="fw-bold mb-3">My Subscriptions</h4>
            <div class="row g-3">
              @for (sub of activeSubscriptions; track sub.id) {
                <div class="col-md-6 col-lg-4">
                  <div class="card border-0 shadow-sm">
                    <div class="card-body">
                      <div class="d-flex justify-content-between align-items-start mb-2">
                        <h5 class="fw-bold text-success mb-0">{{ sub.plan_name }}</h5>
                        @if (sub.is_active) {
                          <span class="badge bg-success">Active</span>
                        } @else {
                          <span class="badge bg-secondary">Expired</span>
                        }
                      </div>
                      <p class="mb-1">{{ sub.duration }} Days Access</p>
                      <p class="text-success fw-bold mb-1">{{ '$' + sub.price.toFixed(2) }}</p>
                      @if (sub.end_date) {
                        <p class="text-muted small mb-2">
                          Expires: {{ sub.end_date | date:'mediumDate' }}
                        </p>
                      }
                      @if (sub.is_active) {
                        <button class="btn btn-outline-danger btn-sm" (click)="cancelSubscription(sub.id)">Cancel</button>
                      }
                    </div>
                  </div>
                </div>
              }
            </div>
          </div>
        }
      }
    </div>
  `,
  styles: [`
    .plan-card:hover {
      transform: translateY(-8px);
      transition: transform 0.3s ease;
      box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
    }
  `]
})
export class SubscriptionsComponent implements OnInit {
  plans: Plan[] = [];
  activeSubscriptions: Subscription[] = [];
  loadingPlans = true;
  subscribing = false;
  selectedPlanId = 0;

  constructor(
    private subscriptionService: SubscriptionService,
    public authService: AuthService,
    private notification: NotificationService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadPlans();
    if (this.authService.isLoggedIn()) {
      this.loadSubscriptions();
    }
  }

  loadPlans(): void {
    this.loadingPlans = true;
    this.subscriptionService.getPlans().subscribe({
      next: (plans) => {
        this.plans = plans;
        this.loadingPlans = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load plans:', err);
        this.loadingPlans = false;
        this.cdr.detectChanges();
      }
    });
  }

  loadSubscriptions(): void {
    this.subscriptionService.getSubscriptions().subscribe({
      next: (subs) => {
        this.activeSubscriptions = subs;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load subscriptions:', err);
        this.activeSubscriptions = [];
        this.cdr.detectChanges();
      }
    });
  }

  hasActivePlan(planName: string): boolean {
    return this.activeSubscriptions.some(
      sub => sub.plan_name === planName && sub.is_active
    );
  }

  subscribe(plan: Plan): void {
    if (!this.authService.isLoggedIn()) {
      this.notification.warning('Please login to subscribe');
      return;
    }
    this.subscribing = true;
    this.selectedPlanId = plan.id;
    this.subscriptionService.subscribe({
      plan_id: plan.id
    }).subscribe({
      next: () => {
        this.notification.success(`Subscribed to ${plan.name}!`);
        this.subscribing = false;
        this.loadSubscriptions();
      },
      error: (err) => {
        const msg = err.error?.message || 'Failed to subscribe';
        this.notification.error(msg);
        this.subscribing = false;
      }
    });
  }

  cancelSubscription(id: number): void {
    this.subscriptionService.cancelSubscription(id).subscribe({
      next: () => {
        this.notification.success('Subscription cancelled');
        this.loadSubscriptions();
      },
      error: (err) => {
        const msg = err.error?.message || 'Failed to cancel subscription';
        this.notification.error(msg);
      }
    });
  }
}
