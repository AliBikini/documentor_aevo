import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocEditorBarComponent } from './doc-editor-bar.component';

describe('DocEditorBarComponent', () => {
  let component: DocEditorBarComponent;
  let fixture: ComponentFixture<DocEditorBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocEditorBarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DocEditorBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
