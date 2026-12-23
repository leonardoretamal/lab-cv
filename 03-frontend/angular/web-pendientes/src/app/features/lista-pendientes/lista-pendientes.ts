import { Component, OnInit, inject, signal } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Pendiente } from '../../core/models/pendiente.model';
import { Pendientes } from '../../core/services/pendientes';

@Component({
  selector: 'app-lista-pendientes',
  imports: [ReactiveFormsModule],
  templateUrl: './lista-pendientes.html',
  styleUrl: './lista-pendientes.css',
})
export class ListaPendientes implements OnInit {
  private readonly pendientesService = inject(Pendientes);
  private readonly fb = inject(FormBuilder);

  protected readonly title = signal('Lista de pendientes');
  protected readonly pendientes = signal<Pendiente[]>([]);
  protected readonly cargando = signal(false);
  protected readonly error = signal<string | null>(null);

  protected readonly formulario = this.fb.nonNullable.group({
    titulo: ['', [Validators.required]],
  });

  ngOnInit(): void {
    this.cargar();
  }

  protected cargar(): void {
    this.cargando.set(true);
    this.error.set(null);

    this.pendientesService.listar().subscribe({
      next: (datos) => this.pendientes.set(datos),
      error: () => {
        this.error.set('No se pudieron cargar los pendientes');
        this.cargando.set(false);
      },
      complete: () => this.cargando.set(false),
    });
  }

  protected agregar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const titulo = this.formulario.controls.titulo.value.trim();
    if (titulo.length === 0) return;

    this.pendientesService.crear(titulo).subscribe({
      next: () => {
        this.formulario.reset({ titulo: '' });
        this.cargar();
      },
      error: () => this.error.set('No se pudo agregar el pendiente'),
    });
  }

  protected eliminar(id: number): void {
    this.pendientesService.eliminar(id).subscribe({
      next: () => {
        this.pendientes.update((lista) =>
          lista.filter((p) => p.id !== id),
        );
      },
      error: () => this.error.set('No se pudo eliminar el pendiente'),
    });
  }
}