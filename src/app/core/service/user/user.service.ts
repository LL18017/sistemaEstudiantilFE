import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject, resource, signal } from '@angular/core';
import { catchError, firstValueFrom, Observable, throwError } from 'rxjs';

import { userDto, userRequestDto } from '../../model/dto/useDto';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private http = inject(HttpClient);

  // signals
  inicio = signal(0);
  fin = signal(20);
  // resource reactivo
  usersResource = resource({
    params: () => ({
      inicio: this.inicio(),
      fin: this.fin(),
    }),

    loader: async ({ params }) => {
      let httpParams = new HttpParams().set('inicio', params.inicio).set('fin', params.fin);

      // búsqueda opcional
      return await firstValueFrom(
        this.http.get<userDto[]>('user/all', {
          params: httpParams,
        }),
      );
    },

    defaultValue: [],
  });

  // paginación
  setInicio(value: number) {
    this.inicio.set(value);
  }
  setFin(value: number) {
    this.fin.set(value);
  }
  // siguiente página
  nextPage() {
    const size = this.fin() - this.inicio();
    this.inicio.update((v) => v + size);
    this.fin.update((v) => v + size);
  }
  // página anterior
  prevPage() {
    const size = this.fin() - this.inicio();
    const newInicio = Math.max(0, this.inicio() - size);
    this.inicio.set(newInicio);
    this.fin.set(newInicio + size);
  }

  createUser(user: userRequestDto): Observable<userDto> {
    return this.http.post<userDto>('user',  user ).pipe(
      catchError((err) => {
        return throwError(() => err);
      }),
    );
  }
}
