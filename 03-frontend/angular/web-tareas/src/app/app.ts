import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Tarea, Tareas } from './tareas';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private readonly tareasService = inject(Tareas);
  private readonly fb = inject(FormBuilder);

  protected readonly title = signal('Gestor de tareas');
  protected readonly tareas = signal<Tarea[]>([]);
  protected readonly cargando = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly editandoId = signal<number | null>(null);

  protected readonly formulario = this.fb.nonNullable.group({
    titulo: ['', [Validators.required, Validators.minLength(3)]],
  });

  ngOnInit(): void {
    this.cargar();
  }

  protected cargar(): void {
    this.cargando.set(true);
    this.error.set(null);

    this.tareasService.listar().subscribe({
      next: (datos) => this.tareas.set(datos),
      error: () => {
        this.error.set('No se pudieron cargar las tareas');
        this.cargando.set(false);
      },
      complete: () => this.cargando.set(false),
    });
  }

  protected guardar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const titulo = this.formulario.controls.titulo.value.trim();
    if (titulo.length === 0) return;

    const id = this.editandoId();
    const peticion =
      id === null
        ? this.tareasService.crear(titulo)
        : this.tareasService.actualizar(id, {
            titulo,
            completada: this.buscarCompletada(id),
          });

    peticion.subscribe({
      next: () => {
        this.cancelarEdicion();
        this.cargar();
      },
      error: () => this.error.set('No se pudo guardar la tarea'),
    });
  }

  private buscarCompletada(id: number): boolean {
    return this.tareas().find((t) => t.id === id)?.completada ?? false;
  }

  protected editar(tarea: Tarea): void {
    this.editandoId.set(tarea.id);
    this.formulario.setValue({ titulo: tarea.titulo });
  }

  protected cancelarEdicion(): void {
    this.editandoId.set(null);
    this.formulario.reset({ titulo: '' });
  }

  protected alternarCompletada(tarea: Tarea): void {
    this.tareasService
      .actualizar(tarea.id, {
        titulo: tarea.titulo,
        completada: !tarea.completada,
      })
      .subscribe({
        next: (actualizada) => {
          this.tareas.update((lista) =>
            lista.map((t) => (t.id === actualizada.id ? actualizada : t)),
          );
        },
        error: () => this.error.set('No se pudo actualizar la tarea'),
      });
  }

  protected eliminar(id: number): void {
    this.tareasService.eliminar(id).subscribe({
      next: () => {
        this.tareas.update((lista) => lista.filter((t) => t.id !== id));
      },
      error: () => this.error.set('No se pudo eliminar la tarea'),
    });
  }
}