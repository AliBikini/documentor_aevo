import { Component, Input, OnInit } from '@angular/core';
import { TDocplateModule, TModule } from '../../../../../../documentor-core/documentor-core';
import { ModuleService } from '../../../services/module.service';
import { NgClass, NgIf } from '@angular/common';
import { NgbCollapseModule } from '@ng-bootstrap/ng-bootstrap'
import { DocModuleAlineaComponent } from '../doc-module-alinea/doc-module-alinea.component';
import { CdkDrag, CdkDragHandle } from '@angular/cdk/drag-drop';
import { MatButtonModule } from '@angular/material/button';
import { DocModuleImageComponent } from '../doc-module-image/doc-module-image.component';
import { DocplateService } from '../../../services/docplate.service';
import { DocModuleParagraphComponent } from '../doc-module-paragraph/doc-module-paragraph.component';
import { DocplateModuleEditor } from '../../docplate.module.editor';
import { DocModuleComponentBase } from '../doc-module-component-base';

@Component({
  selector: 'app-doc-module',
  providers: [ModuleService],
  imports: [NgIf, NgClass, NgbCollapseModule, CdkDragHandle, CdkDrag, MatButtonModule,
    DocModuleAlineaComponent, 
    DocModuleImageComponent, 
    DocModuleParagraphComponent
  ],
  templateUrl: './doc-module.component.html',
  styleUrl: './doc-module.component.css'
})
export class DocModuleComponent implements OnInit
{
  @Input()
  public docModuleEditor: DocplateModuleEditor | undefined;
  public docModuleComponent: DocModuleComponentBase | undefined;

  public isCollapsed: boolean = true;

  constructor(private moduleService: ModuleService, private docplateService: DocplateService)
  {
  }

  ngOnInit(): void {
    if (this.docModuleEditor)
    {
      this.docplateService.docModuleComponentRegistered$.subscribe((docModuleComponent: DocModuleComponentBase) => {
          if (docModuleComponent.docModuleEditor == this.docModuleEditor)
          {
            this.docModuleComponent = docModuleComponent;
          }
      });
    }
  }

  public toggleIsCollapsed(): void
  {
    this.isCollapsed = !this.isCollapsed;
  }

  public setIsCollapsed(isCollapsed: boolean)
  {
    this.isCollapsed = isCollapsed;
  }

  public deleteThisModule()
  {
    this.docplateService.removeDocModuleEditor(this.docModuleEditor!);
  }

  public saveChanges()
  {
    this.docModuleComponent?.saveChanges();
  }

  public cancelChanges()
  {
    this.docModuleComponent?.cancelChanges();
  }

  public undo()
  {
    this.docModuleComponent?.undo();
  }
}
