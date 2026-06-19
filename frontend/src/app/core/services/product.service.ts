import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { API_ENDPOINTS } from '../constants/api.constants';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private apiUrl = environment.services.product;

  constructor(private http: HttpClient) {}

  getAllProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}${API_ENDPOINTS.PRODUCTS.ALL}?t=${Date.now()}`);
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}${API_ENDPOINTS.PRODUCTS.BY_ID(id)}`);
  }

  createProduct(product: Product): Observable<any> {
    return this.http.post(`${this.apiUrl}${API_ENDPOINTS.PRODUCTS.ALL}`, product);
  }

  updateProduct(id: number, product: Product): Observable<any> {
    return this.http.put(`${this.apiUrl}${API_ENDPOINTS.PRODUCTS.BY_ID(id)}`, product);
  }

  deleteProduct(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}${API_ENDPOINTS.PRODUCTS.BY_ID(id)}`);
  }
}
