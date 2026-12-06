import { TestBed } from '@angular/core/testing';
import { CidadeService } from './cidade.service';

describe('CidadeService', () => {
  let service: CidadeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CidadeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return the city for a known slug', () => {
    expect(service.getCidade('rio')?.titulo).toBe('Rio de Janeiro');
    expect(service.getCidade('ny')?.titulo).toBe('New York');
    expect(service.getCidade('paris')?.titulo).toBe('Paris');
  });

  it('should return undefined for an unknown slug', () => {
    expect(service.getCidade('tokyo')).toBeUndefined();
  });

  it('should list all cities', () => {
    expect(service.getCidades()).toHaveLength(3);
  });
});
