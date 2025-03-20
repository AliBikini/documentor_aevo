import { AfterViewInit, Component, Input, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { TDocplateModule, TModuleDataValue } from '../../../../../../documentor-core/documentor-core';
import { IDocModuleComponent } from '../idoc-module';
import { DocplateService } from '../../../services/docplate.service';

@Component({
  selector: 'app-doc-module-image',
  imports: [ReactiveFormsModule],
  templateUrl: './doc-module-image.component.html',
  styleUrl: './doc-module-image.component.scss'
})
export class DocModuleImageComponent implements IDocModuleComponent, AfterViewInit, OnInit {
  @Input()
  public docModule: TDocplateModule | undefined;

  public urlValue: TModuleDataValue | undefined;
  public subTextValue: TModuleDataValue | undefined;
    
  public url: FormControl = new FormControl();
  public subText: FormControl = new FormControl();
  public isUnsavedChanges: boolean = false;

  private keyUrl: string = 'url';
  private keySubtext: string = 'subText';

  constructor(private docplateService: DocplateService)
  {
  }

  ngOnInit(): void {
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
        if (element.key == this.keyUrl)
        {
          this.urlValue = element;
        }

        if (element.key == this.keySubtext)
        {
          this.subTextValue = element;
        }
      });

      if (this.urlValue == undefined)
      {
        this.docModule.moduleData.values.push({
          key: this.keyUrl,
          value: ''
        });

        this.urlValue = this.docModule.moduleData.values[0];
      }

      if (this.subTextValue == undefined)
      {
        this.docModule.moduleData.values.push({
          key: this.keySubtext,
          value: ''
        });

        this.subTextValue = this.docModule.moduleData.values[1];
      }

      this.url.setValue(this.urlValue.value);
      this.subText.setValue(this.subTextValue.value);

      this.url.valueChanges.subscribe((sub) => {
        this.isUnsavedChanges = true;
      });

      this.subText.valueChanges.subscribe((sub) => {
        this.isUnsavedChanges = true;
      });
    }
  }

  saveChanges(): void {
    if (this.isUnsavedChanges)
    {
      if (this.docModule && this.urlValue && this.subTextValue)
      {
        this.urlValue.value = this.url.value;
        this.subTextValue.value = this.subText.value;
        this.isUnsavedChanges = false;
      }
    }
  }

  undoChanges(): void {
    if (this.isUnsavedChanges)
    {
      this.url.setValue(this.urlValue?.value);
      this.subText.setValue(this.subTextValue?.value);
      this.isUnsavedChanges = false;
    }
  }
}
