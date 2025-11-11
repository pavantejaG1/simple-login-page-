import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

interface LoginResp { token: string; }

type RegisterResp = string;

@Injectable({
  providedIn: 'root',
})


export class AuthService {
  private base = 'http://localhost:8085/api/auth';

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<LoginResp> {
    return this.http.post<LoginResp>(`${this.base}/login`, { username, password });
  }

  register(username: string, password: string): Observable<RegisterResp> {
    return this.http.post(`${this.base}/register`, { username, password }, { responseType: 'text' as 'json' }) as Observable<RegisterResp>;
  }

  getToken() {
    return localStorage.getItem('jwt');
  }

  isLoggedIn() {
    return !!this.getToken();
  }

  logout() {
    localStorage.removeItem('jwt');
  }
}
