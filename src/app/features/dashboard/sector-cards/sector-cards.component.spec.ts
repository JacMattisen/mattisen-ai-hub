import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SectorCardsComponent } from './sector-cards.component';

describe('SectorCardsComponent', () => {
  let component: SectorCardsComponent;
  let fixture: ComponentFixture<SectorCardsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SectorCardsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SectorCardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
