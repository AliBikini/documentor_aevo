import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocModuleImageComponent } from './doc-module-image.component';

describe('DocModuleImageComponent', () => {
  let component: DocModuleImageComponent;
  let fixture: ComponentFixture<DocModuleImageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocModuleImageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DocModuleImageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
