import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocModuleDesignChoicesComponent } from './doc-module-design-choices.component';

describe('DocModuleDesignChoiceComponent', () => {
  let component: DocModuleDesignChoicesComponent;
  let fixture: ComponentFixture<DocModuleDesignChoicesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocModuleDesignChoicesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DocModuleDesignChoicesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
