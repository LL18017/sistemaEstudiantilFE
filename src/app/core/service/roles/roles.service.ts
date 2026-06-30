import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject, resource, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { userDto } from '../../model/dto/useDto';
import { roleDto } from '../../model/auth/Role.dto';

@Injectable({
  providedIn: 'root',
})
export class rolesService {

  private http = inject(HttpClient);
  // signals
  inicio = signal(0);
  fin = signal(20);
  // resource reactivo
  rolesResource = resource({

    params: () => ({
      inicio: this.inicio(),
      fin: this.fin(),
    }),

    loader: async () => {
      let httpParams = new HttpParams()
      // búsqueda opcional
      return await firstValueFrom(
        this.http.get<roleDto[]>(
          'roles/all'
        )
      );
    },
    defaultValue: [],
  });

}