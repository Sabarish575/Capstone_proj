import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { API_ENDPOINTS } from '../constants/api.constants';
import { APP_CONSTANTS } from '../constants/app.constants';
import { LoginRequest, LoginResponse, RegisterRequest } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = environment.services.auth;
  private currentUserSubject = new BehaviorSubject<any>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {
    const user = localStorage.getItem(APP_CONSTANTS.USER_NAME_KEY);
    const role = localStorage.getItem(APP_CONSTANTS.ROLE_KEY);
    if (user && role) {
      this.currentUserSubject.next({ name: user, role });
    }
  }

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(
      `${this.apiUrl}${API_ENDPOINTS.AUTH.LOGIN}`,
      credentials
    ).pipe(
      tap(response => {
        localStorage.setItem(APP_CONSTANTS.TOKEN_KEY, response.token);
        localStorage.setItem(APP_CONSTANTS.ROLE_KEY, response.role);
        localStorage.setItem(APP_CONSTANTS.USER_NAME_KEY, response.name);
        this.currentUserSubject.next({ name: response.name, role: response.role });
      })
    );
  }

  register(data: RegisterRequest): Observable<any> {
    return this.http.post(
      `${this.apiUrl}${API_ENDPOINTS.AUTH.REGISTER}`,
      data
    );
  }

  getProfile(): Observable<any> {
    return this.http.get(`${this.apiUrl}${API_ENDPOINTS.AUTH.PROFILE}`);
  }

  logout(): void {
    localStorage.removeItem(APP_CONSTANTS.TOKEN_KEY);
    localStorage.removeItem(APP_CONSTANTS.ROLE_KEY);
    localStorage.removeItem(APP_CONSTANTS.USER_NAME_KEY);
    localStorage.removeItem(APP_CONSTANTS.USER_ID_KEY);
    this.currentUserSubject.next(null);
  }

  getToken(): string | null {
    return localStorage.getItem(APP_CONSTANTS.TOKEN_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  getRole(): string | null {
    return localStorage.getItem(APP_CONSTANTS.ROLE_KEY);
  }

  getUserName(): string | null {
    return localStorage.getItem(APP_CONSTANTS.USER_NAME_KEY);
  }

  hasRole(roles: string[]): boolean {
    const role = this.getRole();
    return role ? roles.includes(role) : false;
  }
}
