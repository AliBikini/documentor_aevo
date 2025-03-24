import { Component, Input, OnInit } from '@angular/core';
import { IDocModuleComponent } from '../idoc-module';
import { TDocplateModule, TModuleDataValue } from '../../../../../../documentor-core/documentor-core';
import { DocplateService } from '../../../services/docplate.service';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { DocplateModuleEditor } from '../../docplate.module.editor';

@Component({
  selector: 'app-doc-module-paragraph',
  imports: [ReactiveFormsModule],
  templateUrl: './doc-module-paragraph.component.html',
  styleUrl: './doc-module-paragraph.component.scss'
})
export class DocModuleParagraphComponent implements IDocModuleComponent, OnInit
{
  @Input()
  docModuleEditor: DocplateModuleEditor | undefined;
  isUnsavedChanges: boolean = false;
  
  public header: FormControl = new FormControl();

  public headerValue: TModuleDataValue | undefined;
  private keyHeader: string = 'text';

  public headerNumberValue: TModuleDataValue | undefined;
  private keyHeaderNumber: string = 'heading';

  constructor (private docplateService: DocplateService)
  {
  }

  ngOnInit(): void 
  {
    this.docplateService.registerDocModuleComponentEditing(this);
  }

  ngAfterViewInit(): void {
    if (this.docModuleEditor)
    {
      if (this.docModuleEditor.docplateModule.moduleData == undefined)
      {
        this.docModuleEditor.docplateModule.moduleData = {
          values: []
        }
      }

      this.docModuleEditor.docplateModule.moduleData?.values.forEach(element => {
        if (element.key == this.keyHeader)
        {
          this.headerValue = element;
        }

        if (element.key == this.keyHeaderNumber)
        {
          this.headerNumberValue = element;
        }
      });

      if (this.headerValue == undefined)
        {
          this.headerValue = {
            key: this.keyHeader,
            value: ''
          }
  
          this.docModuleEditor.docplateModule.moduleData.values.push(this.headerValue);
        }

      if (this.headerNumberValue == undefined)
      {
        this.headerNumberValue = {
          key: this.keyHeaderNumber,
          value: ''
        }

        this.docModuleEditor.docplateModule.moduleData.values.push(this.headerNumberValue);
      }

      this.header.setValue(this.headerValue.value);

      this.header.valueChanges.subscribe((sub) => {
        this.isUnsavedChanges = true;
      });
    }
  }

  public openModule()
  {
    this.docplateService.setDocModuleCurrent(this.docModuleEditor!.docplateModule.uid);
  }

  undoChanges(): void 
  {
    if (this.isUnsavedChanges)
    {
      this.header.setValue(this.headerValue?.value);
      this.isUnsavedChanges = false;
    }
  }

  saveChanges(): void 
  {
    if (this.isUnsavedChanges)
    {
      let headerNumber = 1;
      let docModuleCurrent = this.docModuleEditor?.docplateModuleEditorParent;

      while (docModuleCurrent)
      {
        headerNumber++;
        docModuleCurrent = docModuleCurrent.docplateModuleEditorParent;
      }

      this.headerValue!.value = this.header.value;
      this.headerNumberValue!.value = headerNumber;
      this.isUnsavedChanges = false;
    }
  }
}
