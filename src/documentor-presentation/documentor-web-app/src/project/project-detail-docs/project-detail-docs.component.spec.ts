import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectDetailDocsComponent } from './project-detail-docs.component';

describe('ProjectDetailDocsComponent', () => {
  let component: ProjectDetailDocsComponent;
  let fixture: ComponentFixture<ProjectDetailDocsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectDetailDocsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProjectDetailDocsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
