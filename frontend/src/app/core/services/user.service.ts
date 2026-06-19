import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { API_ENDPOINTS } from '../constants/api.constants';
import { User, ProfileUpdateRequest } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private apiUrl = environment.services.user;

  constructor(private http: HttpClient) {}

  getProfile(): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}${API_ENDPOINTS.USERS.PROFILE}`);
  }

  updateProfile(data: ProfileUpdateRequest): Observable<any> {
    return this.http.put(`${this.apiUrl}${API_ENDPOINTS.USERS.PROFILE}`, data);
  }

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}${API_ENDPOINTS.USERS.ALL}`);
  }

  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}${API_ENDPOINTS.USERS.BY_ID(id)}`);
  }

  updateUserStatus(id: number, status: boolean): Observable<any> {
    return this.http.put(`${this.apiUrl}${API_ENDPOINTS.USERS.STATUS(id)}`, { status });
  }

  updateUserRole(id: number, role: string): Observable<any> {
    return this.http.put(`${this.apiUrl}${API_ENDPOINTS.USERS.ROLE(id)}`, { role });
  }
}
