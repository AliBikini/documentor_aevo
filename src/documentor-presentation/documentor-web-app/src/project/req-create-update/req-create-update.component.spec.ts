import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReqCreateUpdateComponent } from './req-create-update.component';

describe('ReqCreateUpdateComponent', () => {
  let component: ReqCreateUpdateComponent;
  let fixture: ComponentFixture<ReqCreateUpdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReqCreateUpdateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReqCreateUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
