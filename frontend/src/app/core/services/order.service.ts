import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { API_ENDPOINTS } from '../constants/api.constants';
import { Order, OrderDetail, CreateOrderRequest } from '../models/order.model';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private apiUrl = environment.services.order;

  constructor(private http: HttpClient) {}

  createOrder(data: CreateOrderRequest): Observable<any> {
    return this.http.post(`${this.apiUrl}${API_ENDPOINTS.ORDERS.ALL}`, data);
  }

  getOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.apiUrl}${API_ENDPOINTS.ORDERS.ALL}`);
  }

  getOrderById(id: number): Observable<OrderDetail> {
    return this.http.get<OrderDetail>(`${this.apiUrl}${API_ENDPOINTS.ORDERS.BY_ID(id)}`);
  }

  updateOrderStatus(id: number, status: string): Observable<any> {
    return this.http.put(`${this.apiUrl}${API_ENDPOINTS.ORDERS.STATUS(id)}`, { status });
  }
}
