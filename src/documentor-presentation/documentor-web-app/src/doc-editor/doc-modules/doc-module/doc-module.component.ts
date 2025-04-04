import { Component, Input, OnInit } from '@angular/core';
import { TDocplateModule, TModule } from '../../../../../../documentor-core/documentor-core';
import { ModuleService } from '../../../services/module.service';
import { NgClass, NgIf, NgTemplateOutlet } from '@angular/common';
import { NgbCollapseModule } from '@ng-bootstrap/ng-bootstrap'
import { DocModuleAlineaComponent } from '../doc-module-alinea/doc-module-alinea.component';
import { CdkDrag, CdkDragHandle } from '@angular/cdk/drag-drop';
import { MatButtonModule } from '@angular/material/button';
import { DocModuleImageComponent } from '../doc-module-image/doc-module-image.component';
import { DocplateService } from '../../../services/docplate.service';
import { DocModuleParagraphComponent } from '../doc-module-paragraph/doc-module-paragraph.component';
import { DocplateModuleEditor } from '../../docplate.module.editor';
import { DocModuleComponentBase, TDocModuleComponentBaseStateData } from '../doc-module-component-base';

@Component({
  selector: 'app-doc-module',
  providers: [ModuleService],
  imports: [NgIf, NgClass, NgTemplateOutlet, NgbCollapseModule, CdkDragHandle, CdkDrag, MatButtonModule,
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
  private stateDataOnDestroy: TDocModuleComponentBaseStateData | undefined;
  public isCollapsed: boolean = true;

  public isMarkedDeleted: boolean = false;
  public isMarkedEdited: boolean = false;
  public isMarkedAdded: boolean = false;

  public isShow: boolean = false;

  constructor(private moduleService: ModuleService, private docplateService: DocplateService)
  {
  }

  ngOnInit(): void {
    if (this.docModuleEditor)
    {
      this.handleDocModuleEditorCurrent(this.docplateService.getDocModuleEditorCurrent());

      this.docplateService.isDocplateUnsavedChanges$.subscribe((isUnsavedChanges: boolean) => {
        if (!isUnsavedChanges)
        {
          this.isMarkedAdded = false;
          this.isMarkedDeleted = false;
          this.isMarkedEdited = false;
  
          this.docModuleEditor!.isMarkedDeleted = false;
          this.docModuleEditor!.docModuleComponent!.isEdited = false;
        }
      });

      this.docplateService.docModuleEditorCurrent$.subscribe((docModuleEditor: DocplateModuleEditor | undefined) => this.handleDocModuleEditorCurrent(docModuleEditor));

      this.docplateService.docModuleComponentRegistered$.subscribe((docModuleComponent: DocModuleComponentBase) => {
        if (docModuleComponent.docModuleEditor == this.docModuleEditor)
        {
          this.docModuleEditor.docModuleComponent = docModuleComponent;

          if (this.stateDataOnDestroy)
          {
            docModuleComponent.applyStateData(this.stateDataOnDestroy);
            this.stateDataOnDestroy = undefined;
          }

          this.docModuleEditor.docModuleComponent.stateData$.subscribe((stateData) => {
            this.stateDataOnDestroy = stateData;
          });

          this.docModuleEditor.docModuleComponent.isEdited$.subscribe((isEdited: boolean) => {
            this.isMarkedEdited = isEdited;
          });
        }
      });

      this.isMarkedAdded = this.docModuleEditor.isNewlyAdded;
    }
  }

  private handleDocModuleEditorCurrent(docModuleEditor: DocplateModuleEditor | undefined)
  {
    if (this.docModuleEditor?.docplateModuleEditorParent == docModuleEditor)
    {
      this.isShow = true;
      this.docplateService.addDocModuleEditorShowing(this.docModuleEditor!);
    }
    else
    {
      this.isShow = false;
      this.docplateService.removeDocModuleEditorShowing(this.docModuleEditor!);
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

  public delete()
  {
    if (this.isMarkedAdded)
    {
      this.docplateService.removeDocModuleEditor(this.docModuleEditor!);
    }
    else
    {
      this.isMarkedDeleted = !this.isMarkedDeleted;
      this.docModuleEditor!.isMarkedDeleted = this.isMarkedDeleted;
      this.docplateService.emitEdited();
    }
  }

  public applyChanges()
  {
    this.docModuleEditor!.docModuleComponent?.applyChanges();
  }

  public cancelChanges()
  {
    this.docModuleEditor!.docModuleComponent?.cancelChanges();
  }

  public undo()
  {
    this.docModuleEditor!.docModuleComponent?.undo();
  }

  public redo()
  {
    this.docModuleEditor!.docModuleComponent?.redo();
  }

  public reset()
  {
    this.docModuleEditor!.docModuleComponent?.reset();
    this.isMarkedEdited = false;
    this.isMarkedDeleted = false;
  }
}
