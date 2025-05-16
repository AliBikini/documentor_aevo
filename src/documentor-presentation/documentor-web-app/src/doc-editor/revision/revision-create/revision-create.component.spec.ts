import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RevisionCreateComponent } from './revision-create.component';

describe('RevisionCreateComponent', () => {
  let component: RevisionCreateComponent;
  let fixture: ComponentFixture<RevisionCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RevisionCreateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RevisionCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
