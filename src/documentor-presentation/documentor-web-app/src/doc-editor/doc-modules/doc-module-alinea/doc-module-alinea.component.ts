import { AfterViewInit, Component, Input, OnInit, ViewChild } from '@angular/core';
import { TextAreaComponent } from '../text-area/text-area.component';
import { TDocplateModule, TModuleDataValue } from '../../../../../../documentor-core/documentor-core';
import { DocModuleComponentBase, DocModuleComponentDataValue } from '../doc-module-component-base';
import { DocplateService } from '../../../services/docplate.service';
import { NgClass } from '@angular/common';
import { DocplateModuleEditor } from '../../docplate.module.editor';

@Component({
  selector: 'app-doc-module-alinea',
  imports: [TextAreaComponent, NgClass],
  templateUrl: './doc-module-alinea.component.html',
  styleUrl: './doc-module-alinea.component.css'
})
export class DocModuleAlineaComponent extends DocModuleComponentBase implements OnInit, AfterViewInit
{

  public htmlContent: string | undefined;
  private textAreaComponent: TextAreaComponent | undefined;

  private keyTextValue: string = 'text';
  private valueDefaultTextValue: string = '';
  public dataValueText: DocModuleComponentDataValue | undefined;

  constructor(private docplateService: DocplateService)
  {
    super(docplateService);
  }

  ngOnInit(): void 
  {
    this.docplateService.registerDocModuleComponentEditing(this);
  }

  ngAfterViewInit(): void 
  {
    if (this.docModuleEditor)
      {
        this.dataValueText = this.createDataValue(this.keyTextValue, this.valueDefaultTextValue);
        console.log("tadaa:");
        console.log(this.dataValueText);
        this.htmlContent = this.dataValueText!.value;
      }
  }

  onUpdateEditorContent(textAreaComponent: TextAreaComponent)
  {
    this.textAreaComponent = textAreaComponent;
    this.htmlContent = textAreaComponent.getContent();

    if (this.htmlContent != this.dataValueText!.value)
    {
      this._isUnsavedChanges = true;
    }
  }

  protected override handleCancelChanges(): void 
  {
    this.htmlContent = this.dataValueText?.value;
    this.textAreaComponent?.setContent(this.htmlContent!);
  }

  protected override handleUndo(): void 
  {
    
  }

  handleSaveChanges(): void 
  {
    if (this.dataValueText)
    {
      if (this.dataValueText.value != this.htmlContent)
      {
        this.docplateService.saveSnapshotCurrent();
        this.dataValueText.value = this.htmlContent;
      }
    }
  }
}
