import { Injectable, computed, signal } from '@angular/core';
import { IAuthService } from './auth.interface';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { LoginDto } from '../../model/auth/Login.dto';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { LoginResponseDto } from '../../model/auth/LoginResponse.dto';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService implements IAuthService {
  private readonly LOGIN_KEY = 'auth_info';

  //signal central
  private readonly _session = signal<LoginResponseDto | null>(this.loadSession());
  // signal derivadas públicas (readonly)
  readonly isAuthenticated = computed(() => !!this._session());
  readonly token = computed(() => this._session()?.token ?? null);
  readonly refreshToken = computed(() => this._session()?.refreshToken ?? null);
  readonly roles = computed(() => this._session()?.roles ?? null);
  readonly user = computed(() => this._session()?.name ?? null);

  constructor(private http: HttpClient,private router:Router) {}

  login(data: LoginDto): Observable<LoginResponseDto> {
    return this.http.post<LoginResponseDto>('auth/login', data).pipe(
      tap((response) => this.saveSession(response)),
      catchError((err: HttpErrorResponse) => {
        if (err.status === 401) {
          console.error('Usuario o contraseña incorrectos');
        }
        return throwError(() => err);
      }),
    );
  }

  logout(): void {
    localStorage.removeItem(this.LOGIN_KEY);
    this._session.set(null);
     this.router.navigate(['/login']);
  }

  // ── Privados ────────────────────────────────────────────────────────────────

  private saveSession(response: LoginResponseDto): void {
    localStorage.setItem(this.LOGIN_KEY, JSON.stringify(response));
    this._session.set(response);
  }

  private loadSession(): LoginResponseDto | null {
    try {
      const raw = localStorage.getItem(this.LOGIN_KEY);
      return raw ? (JSON.parse(raw) as LoginResponseDto) : null;
    } catch {
      return null;
    }
  }
}
