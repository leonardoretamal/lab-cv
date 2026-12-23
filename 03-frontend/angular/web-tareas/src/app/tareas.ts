import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Tarea {
  id: number;
  titulo: string;
  completada: boolean;
  creada_en?: string;
}

@Service()
export class Tareas {
  private readonly http = inject(HttpClient);
  private readonly url = 'http://localhost:3000/api/tareas';

  listar(): Observable<Tarea[]> {
    return this.http.get<Tarea[]>(this.url);
  }

  crear(titulo: string): Observable<Tarea> {
    return this.http.post<Tarea>(this.url, { titulo });
  }

  actualizar(
    id: number,
    cambios: { titulo: string; completada: boolean },
  ): Observable<Tarea> {
    return this.http.put<Tarea>(`${this.url}/${id}`, cambios);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}