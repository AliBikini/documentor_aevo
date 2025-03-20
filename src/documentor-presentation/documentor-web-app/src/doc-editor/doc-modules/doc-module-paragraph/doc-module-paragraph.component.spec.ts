import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocModuleParagraphComponent } from './doc-module-paragraph.component';

describe('DocModuleParagraphComponent', () => {
  let component: DocModuleParagraphComponent;
  let fixture: ComponentFixture<DocModuleParagraphComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocModuleParagraphComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DocModuleParagraphComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
