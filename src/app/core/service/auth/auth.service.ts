import { Injectable } from '@angular/core';
import { IAuthService } from './auth.interface';
import { Observable } from 'rxjs';
import { LoginDto } from '../../model/auth/Login.dto';
import { HttpClient } from '@angular/common/http';
import { LoginResponseDto } from '../../model/auth/LoginResponse.dto';

@Injectable({
  providedIn: 'root',
})
export class AuthService implements IAuthService {
  constructor(private http: HttpClient) {}

  login(data: LoginDto): Observable<LoginResponseDto> {
    return this.http.post<LoginResponseDto>('auth/login', data);
  }
}
