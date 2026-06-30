import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { catchError, throwError } from 'rxjs';

import { AuthService } from '../service/auth/auth.service';
export const responseInterceptor: HttpInterceptorFn = (req, next) => {
  

  const snackBar = inject(MatSnackBar);
  const authService = inject(AuthService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {

      let message = 'Ha ocurrido un error inesperado';

      switch (error.status) {

        case 0:
          message = 'No se pudo conectar con el servidor';
          break;

        case 400:
          message = error.error?.message ?? 'Solicitud inválida';
          break;

        case 401:
          message = error.error?.message ??'Sesión expirada';
          authService.logout();
          break;

        case 403:
          message = 'No tiene permisos para realizar esta acción';
          break;

        case 404:
          message = 'Recurso no encontrado';
          break;

        case 500:
          message = error.error?.message ?? 'Error interno del servidor';
          break;
      }

      snackBar.open(
        message,
        'Cerrar',
        {
          duration: 4000,
          horizontalPosition: 'right',
          verticalPosition: 'top'
        }
      );

      return throwError(() => error);
    })
  );
};
