import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService, Notification } from '../../../core/services/notification.service';

@Component({
  selector: 'app-alert',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="alert-container position-fixed top-0 end-0 p-3" style="z-index: 9999;">
      @for (notification of notifications; track notification.id) {
        <div class="alert alert-{{ getAlertClass(notification.type) }} alert-dismissible fade show" role="alert">
          {{ notification.message }}
          <button type="button" class="btn-close" (click)="dismiss(notification.id!)"></button>
        </div>
      }
    </div>
  `,
  styles: [`
    .alert-container {
      max-width: 400px;
    }
  `]
})
export class AlertComponent {
  notifications: Notification[] = [];

  constructor(private notificationService: NotificationService) {
    this.notificationService.notifications$.subscribe(
      notifications => this.notifications = notifications
    );
  }

  getAlertClass(type: string): string {
    const classes: Record<string, string> = {
      success: 'success',
      error: 'danger',
      warning: 'warning',
      info: 'info'
    };
    return classes[type] || 'info';
  }

  dismiss(id: number): void {
    this.notificationService.dismiss(id);
  }
}
