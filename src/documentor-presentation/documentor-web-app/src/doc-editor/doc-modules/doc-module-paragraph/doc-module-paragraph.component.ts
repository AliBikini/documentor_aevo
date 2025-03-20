import { Component, Input, OnInit } from '@angular/core';
import { IDocModuleComponent } from '../idoc-module';
import { TDocplateModule, TModuleDataValue } from '../../../../../../documentor-core/documentor-core';
import { DocplateService } from '../../../services/docplate.service';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-doc-module-paragraph',
  imports: [ReactiveFormsModule],
  templateUrl: './doc-module-paragraph.component.html',
  styleUrl: './doc-module-paragraph.component.scss'
})
export class DocModuleParagraphComponent implements IDocModuleComponent, OnInit
{
  @Input()
  docModule: TDocplateModule | undefined;
  isUnsavedChanges: boolean = false;
  
  public header: FormControl = new FormControl();
  public headerValue: TModuleDataValue | undefined;
  private keyHeader: string = 'text';

  constructor (private docplateService: DocplateService)
  {
  }

  ngOnInit(): void 
  {
    this.docplateService.registerDocModuleComponentEditing(this);
  }

  ngAfterViewInit(): void {
    if (this.docModule)
    {
      if (this.docModule.moduleData == undefined)
      {
        this.docModule.moduleData = {
          values: []
        }
      }

      this.docModule.moduleData?.values.forEach(element => {
        if (element.key == this.keyHeader)
        {
          this.headerValue = element;
        }
      });

      if (this.headerValue == undefined)
      {
        this.docModule.moduleData.values.push({
          key: this.keyHeader,
          value: ''
        });

        this.headerValue = this.docModule.moduleData.values[0];
      }

      this.header.setValue(this.headerValue.value);

      this.header.valueChanges.subscribe((sub) => {
        this.isUnsavedChanges = true;
      });
    }
  }

  public openModule()
  {
    this.docplateService.setDocModuleCurrent(this.docModule!);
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
      this.headerValue!.value = this.header.value;
      this.isUnsavedChanges = false;
    }
  }
}
