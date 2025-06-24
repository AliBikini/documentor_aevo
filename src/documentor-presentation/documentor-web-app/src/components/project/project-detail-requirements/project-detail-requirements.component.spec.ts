import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectDetailRequirementsComponent } from './project-detail-requirements.component';

describe('ProjectDetailRequirementsComponent', () => {
  let component: ProjectDetailRequirementsComponent;
  let fixture: ComponentFixture<ProjectDetailRequirementsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectDetailRequirementsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectDetailRequirementsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // it('should create', () => {
  //   expect(component).toBeTruthy();
  // });
});
