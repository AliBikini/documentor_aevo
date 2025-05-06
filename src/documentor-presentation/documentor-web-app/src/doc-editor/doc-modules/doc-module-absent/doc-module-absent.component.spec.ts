import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocModuleAbsentComponent } from './doc-module-absent.component';

describe('DocModuleAbsentComponent', () => {
  let component: DocModuleAbsentComponent;
  let fixture: ComponentFixture<DocModuleAbsentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocModuleAbsentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DocModuleAbsentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
