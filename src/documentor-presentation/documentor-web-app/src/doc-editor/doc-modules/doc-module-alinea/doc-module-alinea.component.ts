import { AfterViewInit, Component, Input, OnInit, ViewChild } from '@angular/core';
import { TextAreaComponent } from '../text-area/text-area.component';
import { TDocplateModule, TModuleDataValue } from '../../../../../../documentor-core/documentor-core';
import { IDocModuleComponent } from '../idoc-module';
import { DocplateService } from '../../../services/docplate.service';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-doc-module-alinea',
  imports: [TextAreaComponent, NgClass],
  templateUrl: './doc-module-alinea.component.html',
  styleUrl: './doc-module-alinea.component.css'
})
export class DocModuleAlineaComponent implements OnInit, AfterViewInit, IDocModuleComponent
{
  @Input()
  public docModule: TDocplateModule | undefined;
  public htmlContent: string | undefined;
  public textValue: TModuleDataValue | undefined;
  private keyTextValue: string = 'text';
  public isUnsavedChanges: boolean = false;
  private textAreaComponent: TextAreaComponent | undefined;

  constructor(private docplateService: DocplateService)
  {
  }

  ngOnInit(): void 
  {
    this.docplateService.registerDocModuleComponentEditing(this);
  }

  ngAfterViewInit(): void 
  {
    if (this.docModule)
      {
        if (this.docModule.moduleData == undefined)
        {
          this.docModule.moduleData = {
            values: []
          }
        }
  
        this.docModule.moduleData?.values.forEach(element => {
          if (element.key == this.keyTextValue)
          {
            this.textValue = element;
          }
        });
  
        if (this.textValue == undefined)
        {
          this.docModule.moduleData.values.push({
            key: this.keyTextValue,
            value: ''
          });
  
          this.textValue = this.docModule.moduleData.values[0];
        }

        this.htmlContent = this.textValue.value;
      }
  }

  onUpdateEditorContent(textAreaComponent: TextAreaComponent)
  {
    this.textAreaComponent = textAreaComponent;
    this.htmlContent = textAreaComponent.getContent();

    if (this.htmlContent != this.textValue?.value)
    {
      this.isUnsavedChanges = true;
    }
  }

  saveChanges(): void 
  {
    if (this.isUnsavedChanges)
    {
      if (this.textValue)
        {
          if (this.textValue.value != this.htmlContent)
          {
            this.docplateService.saveSnapshotCurrent();
            this.textValue.value = this.htmlContent;
            this.isUnsavedChanges = false;
          }
        }
    }
  }

  undoChanges(): void 
  {
    if (this.isUnsavedChanges)
    {
      this.htmlContent = this.textValue?.value;
      this.textAreaComponent?.setContent(this.htmlContent!);
      this.isUnsavedChanges = false;
    }
  }
}
