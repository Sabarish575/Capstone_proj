import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { API_ENDPOINTS } from '../constants/api.constants';
import { CartItem } from '../models/cart.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private apiUrl = environment.services.cart;
  private cartCountSubject = new BehaviorSubject<number>(0);
  cartCount$ = this.cartCountSubject.asObservable();

  constructor(private http: HttpClient) {}

  getCart(): Observable<CartItem[]> {
    return this.http.get<CartItem[]>(`${this.apiUrl}${API_ENDPOINTS.CART.ALL}`);
  }

  addToCart(productId: number, quantity: number): Observable<any> {
    return this.http.post(`${this.apiUrl}${API_ENDPOINTS.CART.ADD}`, {
      product_id: productId,
      quantity
    }).pipe(
      tap(() => this.refreshCartCount())
    );
  }

  updateCartItem(cartId: number, quantity: number): Observable<any> {
    return this.http.put(`${this.apiUrl}${API_ENDPOINTS.CART.UPDATE}`, {
      cart_id: cartId,
      quantity
    }).pipe(
      tap(() => this.refreshCartCount())
    );
  }

  removeFromCart(cartId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}${API_ENDPOINTS.CART.REMOVE(cartId)}`).pipe(
      tap(() => this.refreshCartCount())
    );
  }

  refreshCartCount(): void {
    this.getCart().subscribe({
      next: (items) => {
        const count = items.reduce((sum, item) => sum + item.quantity, 0);
        this.cartCountSubject.next(count);
      },
      error: () => this.cartCountSubject.next(0)
    });
  }
}
