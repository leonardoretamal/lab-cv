import { Component, signal, computed } from '@angular/core';

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Hola, Angular 22');
  contador = signal(0);
  doble = computed(() => this.contador() * 2);
  list = computed(() =>
    Array.from({ length: this.contador() }, (_, i) => i + 1),
  );

  sumar() {
    this.contador.update((n) => n + 1);
  }

  volverACero() {
    this.contador.set(0);
  }
}