import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Tareas } from './tareas';

describe('Tareas', () => {
  let service: Tareas;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(Tareas);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});