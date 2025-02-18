import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectDetailBarComponent } from './project-detail-bar.component';

describe('ProjectDetailBarComponent', () => {
  let component: ProjectDetailBarComponent;
  let fixture: ComponentFixture<ProjectDetailBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectDetailBarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProjectDetailBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
