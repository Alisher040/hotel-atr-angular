import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Contants } from './contants';

describe('Contants', () => {
  let component: Contants;
  let fixture: ComponentFixture<Contants>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Contants],
    }).compileComponents();

    fixture = TestBed.createComponent(Contants);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
