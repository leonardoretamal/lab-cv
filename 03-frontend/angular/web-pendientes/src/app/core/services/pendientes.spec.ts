import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Pendientes } from './pendientes';

describe('Pendientes', () => {
  let service: Pendientes;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(Pendientes);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});