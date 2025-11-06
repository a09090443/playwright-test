import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private isAuthenticatedSignal = signal<boolean>(false);
  isAuthenticated = this.isAuthenticatedSignal.asReadonly();

  constructor(private router: Router) {
    // 檢查 localStorage 中是否有登入狀態
    const stored = localStorage.getItem('isAuthenticated');
    if (stored === 'true') {
      this.isAuthenticatedSignal.set(true);
    }
  }

  login(username: string, password: string): boolean {
    // 簡單的示範登入邏輯（實際應用應該呼叫後端 API）
    if (username === 'admin' && password === 'admin123') {
      this.isAuthenticatedSignal.set(true);
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('username', username);
      return true;
    }
    return false;
  }

  logout(): void {
    this.isAuthenticatedSignal.set(false);
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('username');
    this.router.navigate(['/login']);
  }

  getUsername(): string | null {
    return localStorage.getItem('username');
  }
}
