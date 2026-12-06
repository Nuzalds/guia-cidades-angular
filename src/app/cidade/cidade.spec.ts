import { CommonModule } from '@angular/common';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, RouterLink } from '@angular/router';
import { Cidade } from './cidade';

describe('Cidade', () => {
  let component: Cidade;
  let fixture: ComponentFixture<Cidade>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        CommonModule,
        RouterLink,
      ],
      providers: [
        provideRouter([]),
      ],
      declarations: [Cidade],
    }).compileComponents();

    fixture = TestBed.createComponent(Cidade);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
