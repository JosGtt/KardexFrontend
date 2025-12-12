import { TestBed } from '@angular/core/testing';

import { ConeccionServicioService } from './coneccion-servicio.service';

describe('ConeccionServicioService', () => {
  let service: ConeccionServicioService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConeccionServicioService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
