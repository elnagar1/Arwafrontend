import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

import { environment } from '../../environments/environment';

export const API_URL = environment.apiUrl;

interface Session {
  token: string;
  expires_at: string;
}

const STORAGE_KEY = 'admin_session';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);

  /** The saved token, or null when logged out or expired. */
  get token(): string | null {
    try {
      const session: Session | null = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
      return session && new Date(session.expires_at) > new Date() ? session.token : null;
    } catch {
      return null;
    }
  }

  login(username: string, password: string): Observable<Session> {
    return this.http
      .post<Session>(`${API_URL}/login`, { username, password })
      .pipe(tap((session) => localStorage.setItem(STORAGE_KEY, JSON.stringify(session))));
  }

  logout(): Observable<unknown> {
    return this.http.post(`${API_URL}/logout`, {});
  }

  clearSession(): void {
    localStorage.removeItem(STORAGE_KEY);
  }
}
