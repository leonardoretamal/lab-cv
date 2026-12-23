import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Pendiente } from '../models/pendiente.model';

@Service()
export class Pendientes {
  private readonly http = inject(HttpClient);
  private readonly url = 'http://localhost:3000/api/pendientes';

  listar(): Observable<Pendiente[]> {
    return this.http.get<Pendiente[]>(this.url);
  }

  crear(titulo: string): Observable<Pendiente> {
    return this.http.post<Pendiente>(this.url, { titulo });
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}