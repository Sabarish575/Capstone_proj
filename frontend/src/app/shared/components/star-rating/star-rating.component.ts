import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-star-rating',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="star-rating d-inline-flex gap-1">
      @for (star of stars; track star) {
        <button
          type="button"
          class="btn btn-link p-0 border-0"
          (click)="rate(star)"
          (mouseenter)="hoverStar = star"
          (mouseleave)="hoverStar = 0"
          [style.color]="getStarColor(star)"
          style="font-size: 1.5rem; text-decoration: none;">
          @if (star <= (hoverStar || rating)) {
            &#9733;
          } @else {
            &#9734;
          }
        </button>
      }
    </div>
  `
})
export class StarRatingComponent {
  @Input() rating = 0;
  @Output() ratingChange = new EventEmitter<number>();
  @Input() readonly = false;
  hoverStar = 0;
  stars = [1, 2, 3, 4, 5];

  rate(star: number): void {
    if (!this.readonly) {
      this.rating = star;
      this.ratingChange.emit(star);
    }
  }

  getStarColor(star: number): string {
    if (star <= (this.hoverStar || this.rating)) {
      return '#ffc107';
    }
    return '#dee2e6';
  }
}
