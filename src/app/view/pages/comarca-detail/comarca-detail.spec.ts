import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComarcaDetail } from './comarca-detail';

describe('ComarcaDetail', () => {
  let component: ComarcaDetail;
  let fixture: ComponentFixture<ComarcaDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComarcaDetail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComarcaDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
