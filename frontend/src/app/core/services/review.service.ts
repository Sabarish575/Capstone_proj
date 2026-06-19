import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { API_ENDPOINTS } from '../constants/api.constants';
import { Review, CreateReviewRequest } from '../models/review.model';

@Injectable({ providedIn: 'root' })
export class ReviewService {
  private apiUrl = environment.services.review;

  constructor(private http: HttpClient) {}

  getAllReviews(): Observable<Review[]> {
    return this.http.get<Review[]>(`${this.apiUrl}${API_ENDPOINTS.REVIEWS.ALL}`);
  }

  getReviewsByProduct(productId: number): Observable<Review[]> {
    return this.http.get<Review[]>(`${this.apiUrl}${API_ENDPOINTS.REVIEWS.BY_PRODUCT(productId)}`);
  }

  addReview(data: CreateReviewRequest): Observable<any> {
    return this.http.post(`${this.apiUrl}${API_ENDPOINTS.REVIEWS.ALL}`, data);
  }

  deleteReview(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}${API_ENDPOINTS.REVIEWS.DELETE(id)}`);
  }
}
