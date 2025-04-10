import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReqBrowserComponent } from './req-browser.component';

describe('ReqBrowserComponent', () => {
  let component: ReqBrowserComponent;
  let fixture: ComponentFixture<ReqBrowserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReqBrowserComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReqBrowserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
