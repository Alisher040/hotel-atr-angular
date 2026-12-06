import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OurRooms } from './our-rooms';

describe('OurRooms', () => {
  let component: OurRooms;
  let fixture: ComponentFixture<OurRooms>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OurRooms],
    }).compileComponents();

    fixture = TestBed.createComponent(OurRooms);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
