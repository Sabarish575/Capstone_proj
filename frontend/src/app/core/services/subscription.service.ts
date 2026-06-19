import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { API_ENDPOINTS } from '../constants/api.constants';
import { Plan, Subscription, SubscribeRequest } from '../models/subscription.model';

@Injectable({ providedIn: 'root' })
export class SubscriptionService {
  private apiUrl = environment.services.subscription;

  constructor(private http: HttpClient) {}

  getPlans(): Observable<Plan[]> {
    return this.http.get<Plan[]>(`${this.apiUrl}${API_ENDPOINTS.PLANS.ALL}?t=${Date.now()}`);
  }

  createPlan(plan: Partial<Plan>): Observable<any> {
    return this.http.post(`${this.apiUrl}${API_ENDPOINTS.PLANS.ALL}`, plan);
  }

  updatePlan(id: number, plan: Partial<Plan>): Observable<any> {
    return this.http.put(`${this.apiUrl}${API_ENDPOINTS.PLANS.ALL}/${id}`, plan);
  }

  deletePlan(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}${API_ENDPOINTS.PLANS.ALL}/${id}`);
  }

  subscribe(data: SubscribeRequest): Observable<any> {
    return this.http.post(`${this.apiUrl}${API_ENDPOINTS.SUBSCRIPTIONS.SUBSCRIBE}`, data);
  }

  getSubscriptions(): Observable<Subscription[]> {
    return this.http.get<Subscription[]>(`${this.apiUrl}${API_ENDPOINTS.SUBSCRIPTIONS.ALL}`);
  }

  cancelSubscription(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}${API_ENDPOINTS.SUBSCRIPTIONS.DELETE(id)}`);
  }

  checkActiveSubscription(userId: number): Observable<{ active: boolean; subscription?: Subscription }> {
    return this.http.get<{ active: boolean; subscription?: Subscription }>(
      `${this.apiUrl}/api/subscriptions/active/${userId}`
    );
  }
}
