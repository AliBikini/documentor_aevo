import {
  AfterViewInit,
  Component,
  Input,
  OnInit,
  ViewChild,
} from '@angular/core';
import { TextAreaComponent } from '../text-area/text-area.component';
import {
  TDocplateModule,
  TModuleDataValue,
} from '../../../../../../../documentor-core/documentor-core';
import {
  DocModuleComponentBase,
  DocModuleComponentBaseChangeType,
  DocModuleComponentDataValue,
} from '../doc-module-component-base';
import { DocplateService } from '../../../../services/docplate.service';
import { NgClass } from '@angular/common';
import { DocplateModuleEditor } from '../../docplate.module.editor';
import { ToastService } from '../../../../services/toast.service';

@Component({
  selector: 'app-doc-module-alinea',
  imports: [TextAreaComponent, NgClass],
  templateUrl: './doc-module-alinea.component.html',
  styleUrl: './doc-module-alinea.component.css',
})
export class DocModuleAlineaComponent
  extends DocModuleComponentBase
  implements AfterViewInit
{
  public htmlContent: string | undefined;
  private textAreaComponent: TextAreaComponent | undefined;

  private keyTextValue: string = 'text';
  private valueDefaultTextValue: string = '';
  public dataValueText: DocModuleComponentDataValue | undefined;

  constructor(docplateService: DocplateService, toastService: ToastService) {
    super(docplateService, toastService);
  }

  ngAfterViewInit(): void {
    if (this.docModuleEditor) {
      this.dataValueText = this.createDataValue(
        this.keyTextValue,
        this.valueDefaultTextValue
      );
      this.htmlContent = this.dataValueText!.getValueDataValue();
    }
  }

  onUpdateEditorContent(textAreaComponent: TextAreaComponent) {
    this.textAreaComponent = textAreaComponent;
    this.htmlContent = textAreaComponent.getContent();

    if (this.htmlContent != this.dataValueText!.getValueDataValue()) {
      this.markUnappliedChanges(DocModuleComponentBaseChangeType.Change);
    }
  }

  protected override handleCancelChanges(): void {
    this.htmlContent = this.dataValueText?.getValueDataValue();
    this.textAreaComponent?.setContent(this.htmlContent!);
  }

  protected override handleVersionChange(indexVersion: number): void {
    this.htmlContent = this.dataValueText?.getValue(indexVersion);
    this.textAreaComponent?.setContent(this.htmlContent!);
  }

  protected override handleApplyChanges(): void {
    if (this.dataValueText) {
      if (this.dataValueText.getValueDataValue() != this.htmlContent) {
        this.dataValueText.setValue(this.htmlContent);
      }
    }
  }

  protected override getNameModule(): string {
    return 'Alinea';
  }
  protected override getIsOpenable(): boolean {
    return true;
  }
}
