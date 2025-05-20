import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RevisionCreateUpdateComponent } from './revision-createUpdate.component';

describe('RevisionCreateUpdateComponent', () => {
  let component: RevisionCreateUpdateComponent;
  let fixture: ComponentFixture<RevisionCreateUpdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RevisionCreateUpdateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RevisionCreateUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
