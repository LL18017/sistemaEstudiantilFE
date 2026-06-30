import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../service/auth/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authservice=inject(AuthService)
  const token =authservice.token();
  console.log(token);
  
  const url = 'http://localhost:8080';
  const cloned = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    url: `${url}/${req.url}`,
  });
  return next(cloned);
};
