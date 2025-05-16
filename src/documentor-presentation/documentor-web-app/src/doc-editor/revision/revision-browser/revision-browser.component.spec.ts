import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RevisionBrowserComponent } from './revision-browser.component';

describe('RevisionBrowserComponent', () => {
  let component: RevisionBrowserComponent;
  let fixture: ComponentFixture<RevisionBrowserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RevisionBrowserComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RevisionBrowserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
