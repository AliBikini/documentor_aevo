import { Component, Input, OnInit } from '@angular/core';
import { TDocplate, TDocplateModule, TModule, TTemplate } from '../../../../../../documentor-core/documentor-core';
import { ModuleService } from '../../../services/module.service';
import { NgClass, NgIf, NgTemplateOutlet } from '@angular/common';
import { NgbCollapseModule, NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap'
import { DocModuleAlineaComponent } from '../doc-module-alinea/doc-module-alinea.component';
import { CdkDrag, CdkDragHandle, CdkDropList } from '@angular/cdk/drag-drop';
import { MatButtonModule } from '@angular/material/button';
import { DocModuleImageComponent } from '../doc-module-image/doc-module-image.component';
import { DocplateService } from '../../../services/docplate.service';
import { DocModuleParagraphComponent } from '../doc-module-paragraph/doc-module-paragraph.component';
import { DocplateModuleEditor } from '../../docplate.module.editor';
import { DocModuleComponentBase, TDocModuleComponentBaseStateData } from '../doc-module-component-base';
import { delay } from 'rxjs';
import { DocModuleTableComponent } from '../doc-module-table/doc-module-table.component';
import { DocModuleDesignChoicesComponent } from '../doc-module-design-choices/doc-module-design-choices.component';
import { TemplateService } from '../../../services/template.service';

@Component({
  selector: 'app-doc-module',
  providers: [ModuleService],
  imports: [NgIf, NgClass, NgTemplateOutlet, NgbCollapseModule, CdkDragHandle, CdkDrag, MatButtonModule,
    DocModuleAlineaComponent, 
    DocModuleImageComponent, 
    DocModuleParagraphComponent,
    DocModuleTableComponent,
    DocModuleDesignChoicesComponent,
    CdkDrag,
    CdkDropList,
    NgbTooltipModule
  ],
  templateUrl: './doc-module.component.html',
  styleUrl: './doc-module.component.css'
})
export class DocModuleComponent implements OnInit
{
  @Input()
  public docModuleEditor: DocplateModuleEditor | undefined;
  public isTemplateModule: boolean = false;
  public template: TTemplate | undefined;
  private stateDataOnDestroy: TDocModuleComponentBaseStateData | undefined;
  public isCollapsed: boolean = true;

  public isShow: boolean = false;

  constructor(private moduleService: ModuleService, private docplateService: DocplateService, private templateService: TemplateService)
  {
  }

  async ngOnInit(): Promise<void> 
  {
    if (this.docModuleEditor?.docplateModule.moduleTemplateData != undefined)
    {
      this.isTemplateModule = true;
    }

    const docplate: TDocplate = this.docplateService.getDocplateEditing()!;

    this.templateService.get(docplate.idTemplate).subscribe((result) => {
      this.template = result;
    });

    if (this.docModuleEditor)
    {
      this.docplateService.docModuleComponentRegistered$.subscribe((docModuleComponent: DocModuleComponentBase) => {
        if (docModuleComponent.docModuleEditor == this.docModuleEditor)
        {
          this.docModuleEditor.docModuleComponent = docModuleComponent;

          if (this.stateDataOnDestroy)
          {
            this.docModuleEditor.docModuleComponent.applyStateData(this.stateDataOnDestroy);
            this.stateDataOnDestroy = undefined;
          }

          this.docModuleEditor.docModuleComponent.stateData$.subscribe((stateData) => {
            this.stateDataOnDestroy = stateData;
          });

          this.docModuleEditor.docModuleComponent.isEdited$.subscribe((isEdited: boolean) => {
          });
        }
      });

      this.docplateService.isDocplateUnsavedChanges$.subscribe((isUnsavedChanges: boolean) => {
        if (!isUnsavedChanges)
        {
          this.docModuleEditor!.isSetToDelete = false;
          this.docModuleEditor!.docModuleComponent!.isEdited = false;
        }
      });

      this.docplateService.docModuleEditorCurrent$.subscribe((docModuleEditor: DocplateModuleEditor | undefined) => this.handleDocModuleEditorCurrent(docModuleEditor));
      this.docplateService.docplateEditingSaved$.subscribe(() => {
        if (this.stateDataOnDestroy)
        {
          this.stateDataOnDestroy.isEdited = false;
        }
      });

      //Delay in order to have this component appear in the template, so that ngOnInit() gets called in DocModuleComponentBase
      this.isShow = true;
      await delay(1);

      this.handleDocModuleEditorCurrent(this.docplateService.getDocModuleEditorCurrent());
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
    if (this.docModuleEditor!.isNewlyAdded)
    {
      this.docplateService.removeDocModuleEditor(this.docModuleEditor!);
    }
    else
    {
      this.docModuleEditor!.isSetToDelete = !this.docModuleEditor!.isSetToDelete;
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
  }
}
