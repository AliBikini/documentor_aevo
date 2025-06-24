import {
  AfterViewInit,
  Component,
  Input,
  OnDestroy,
  OnInit,
} from '@angular/core';
import {
  TDocplate,
  TTemplate,
} from '../../../../../../documentor-core/documentor-core';
import { NgClass, NgIf, NgTemplateOutlet } from '@angular/common';
import {
  NgbCollapseModule,
  NgbTooltipModule,
} from '@ng-bootstrap/ng-bootstrap';
import { DocModuleAlineaComponent } from '../doc-modules/doc-module-alinea/doc-module-alinea.component';
import { CdkDrag, CdkDragHandle, CdkDropList } from '@angular/cdk/drag-drop';
import { MatButtonModule } from '@angular/material/button';
import { DocModuleImageComponent } from '../doc-modules/doc-module-image/doc-module-image.component';
import { DocplateService } from '../../../services/docplate.service';
import { DocModuleParagraphComponent } from '../doc-modules/doc-module-paragraph/doc-module-paragraph.component';
import { DocplateModuleEditor } from '../docplate.module.editor';
import {
  DocModuleComponentBase,
  TDocModuleComponentBaseStateData,
} from '../doc-modules/doc-module-component-base';
import { delay, Subscription } from 'rxjs';
import { DocModuleTableComponent } from '../doc-modules/doc-module-table/doc-module-table.component';
import { DocModuleDesignChoicesComponent } from '../doc-modules/doc-module-design-choices/doc-module-design-choices.component';
import { TemplateService } from '../../../services/template.service';
import { DocModuleAbsentComponent } from '../doc-modules/doc-module-absent/doc-module-absent.component';
import { DocModuleTocComponent } from '../doc-modules/doc-module-toc/doc-module-toc.component';
import { DocModuleCoverComponent } from '../doc-modules/doc-module-cover/doc-module-cover.component';
import { DocModuleReqIndexComponent } from '../doc-modules/doc-module-req-index/doc-module-req-index.component';
import { DocModuleRevisionTableComponent } from '../doc-modules/doc-module-revision-table/doc-module-revision-table.component';
import { DocModulePageBreakComponent } from '../doc-modules/doc-module-page-break/doc-module-page-break.component';

@Component({
  selector: 'app-doc-module-container',
  imports: [
    NgIf,
    NgClass,
    NgTemplateOutlet,
    NgbCollapseModule,
    CdkDragHandle,
    CdkDrag,
    MatButtonModule,
    CdkDrag,
    CdkDropList,
    NgbTooltipModule,
    DocModuleAlineaComponent,
    DocModuleImageComponent,
    DocModuleParagraphComponent,
    DocModuleTableComponent,
    DocModuleDesignChoicesComponent,
    DocModuleAbsentComponent,
    DocModuleTocComponent,
    DocModuleCoverComponent,
    DocModuleReqIndexComponent,
    DocModuleRevisionTableComponent,
    DocModulePageBreakComponent,
  ],
  templateUrl: './doc-module-container.component.html',
  styleUrl: './doc-module-container.component.css',
})
export class DocModuleComponent implements OnInit, OnDestroy {
  @Input()
  public docModuleEditor: DocplateModuleEditor | undefined;
  public isTemplateModule: boolean = false;
  public template: TTemplate | undefined;
  private stateDataOnDestroy: TDocModuleComponentBaseStateData | undefined;
  public isCollapsed: boolean = true;
  public textTooltipTemplate: string = '';

  public isShow: boolean = false;
  private subs: Subscription[] = [];

  constructor(
    private docplateService: DocplateService,
    private templateService: TemplateService
  ) {}

  ngOnDestroy(): void {
    for (let index = 0; index < this.subs.length; index++) {
      const element = this.subs[index];
      element.unsubscribe();
    }

    this.subs = [];
  }

  async ngOnInit(): Promise<void> {
    if (this.docModuleEditor?.docplateModule.moduleTemplateData != undefined) {
      this.isTemplateModule = true;
    }

    const docplate: TDocplate = this.docplateService.getDocplateEditing()!;

    if (docplate.idTemplate != undefined) {
      this.subs.push(
        this.templateService.get(docplate.idTemplate).subscribe((result) => {
          this.template = result;

          this.textTooltipTemplate = `Module is onderdeel van het ${this.template.name} template.`;

          if (!this.docModuleEditor?.isEditable) {
            this.textTooltipTemplate += '\n - Module mag niet bewerkt worden';
          }
          if (!this.docModuleEditor?.isMovable) {
            this.textTooltipTemplate +=
              '\n - Module mag niet verplaatst worden';
          }
          if (!this.docModuleEditor?.isDeletable) {
            this.textTooltipTemplate +=
              '\n - Module mag niet verwijderd worden';
          }
        })
      );
    }

    if (this.docModuleEditor) {
      this.subs.push(
        this.docModuleEditor.docModuleComponentSet$.subscribe(
          (docModuleComponent: DocModuleComponentBase | undefined) => {
            if (docModuleComponent) {
              if (this.stateDataOnDestroy) {
                docModuleComponent.applyStateData(this.stateDataOnDestroy);
                this.stateDataOnDestroy = undefined;
              }

              this.subs.push(
                docModuleComponent.stateData$.subscribe((stateData) => {
                  this.stateDataOnDestroy = stateData;
                })
              );
            }
          }
        )
      );

      this.subs.push(
        this.docplateService.isDocplateUnsavedChanges$.subscribe(
          (isUnsavedChanges: boolean) => {
            if (!isUnsavedChanges) {
              this.docModuleEditor!.isSetToDelete = false;
              this.docModuleEditor!.docModuleComponent!.isEdited = false;
            }
          }
        )
      );

      this.subs.push(
        this.docplateService.docModuleEditorCurrent$.subscribe(
          (docModuleEditor: DocplateModuleEditor | undefined) =>
            this.handleDocModuleEditorCurrent(docModuleEditor)
        )
      );
      this.subs.push(
        this.docplateService.docplateEditingSaved$.subscribe(() => {
          if (this.stateDataOnDestroy) {
            this.stateDataOnDestroy.isEdited = false;
          }
        })
      );

      //Delay in order to have this component appear in the template, so that ngOnInit() gets called in DocModuleComponentBase
      this.isShow = true;
      await delay(1);

      this.handleDocModuleEditorCurrent(
        this.docplateService.getDocModuleEditorCurrent()
      );
    }
  }

  private handleDocModuleEditorCurrent(
    docModuleEditor: DocplateModuleEditor | undefined
  ) {
    if (this.docModuleEditor?.docplateModuleEditorParent == docModuleEditor) {
      this.isShow = true;
      this.docplateService.addDocModuleEditorShowing(this.docModuleEditor!);
    } else {
      this.isShow = false;
      this.docplateService.removeDocModuleEditorShowing(this.docModuleEditor!);
    }
  }

  public toggleIsCollapsed(): void {
    if (!this.docModuleEditor!.docModuleComponent?.isOpenable) {
      return;
    }

    this.isCollapsed = !this.isCollapsed;
  }

  public setIsCollapsed(isCollapsed: boolean) {
    this.isCollapsed = isCollapsed;
  }

  public delete() {
    if (this.docModuleEditor!.isNewlyAdded) {
      this.docplateService.removeDocModuleEditor(this.docModuleEditor!);
    } else {
      this.docModuleEditor!.isSetToDelete =
        !this.docModuleEditor!.isSetToDelete;
      this.docplateService.emitEdited();
    }
  }

  public applyChanges() {
    this.docModuleEditor!.docModuleComponent?.applyChanges();
  }

  public cancelChanges() {
    this.docModuleEditor!.docModuleComponent?.cancelChanges();
  }

  public undo() {
    this.docModuleEditor!.docModuleComponent?.undo();
  }

  public redo() {
    this.docModuleEditor!.docModuleComponent?.redo();
  }

  public reset() {
    this.docModuleEditor!.docModuleComponent?.reset();
  }
}
