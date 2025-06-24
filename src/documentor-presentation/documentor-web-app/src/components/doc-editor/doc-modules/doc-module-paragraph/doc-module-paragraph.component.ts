import { Component, Input, OnInit } from '@angular/core';
import {
  DocModuleComponentBase,
  DocModuleComponentBaseChangeType,
  DocModuleComponentDataValue,
} from '../doc-module-component-base';
import {
  TDocplateModule,
  TModuleDataValue,
} from '../../../../../../../documentor-core/documentor-core';
import { DocplateService } from '../../../../services/docplate.service';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { DocplateModuleEditor } from '../../docplate.module.editor';
import { ToastService } from '../../../../services/toast.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-doc-module-paragraph',
  imports: [ReactiveFormsModule],
  templateUrl: './doc-module-paragraph.component.html',
  styleUrl: './doc-module-paragraph.component.scss',
})
export class DocModuleParagraphComponent extends DocModuleComponentBase {
  public fcHeader: FormControl = new FormControl();
  public fcIsPageBreak: FormControl = new FormControl();
  public fcIsNumbered: FormControl = new FormControl();

  private keyHeader: string = 'text';
  private valueDefaultHeader: string = '';

  private keyHeaderNumber: string = 'heading';
  private valueDefaultHeaderNumber: number = 1;

  private keyIsPageBreak: string = 'isPageBreak';
  private valueDefaultIsPageBreak: boolean = false;

  private keyIsNumbered: string = 'isNumbered';
  private valueDefaultIsNumbered: boolean = true;

  public dataValueHeader: DocModuleComponentDataValue | undefined;
  public dataValueHeaderNumber: DocModuleComponentDataValue | undefined;
  public dataValueIsPageBreak: DocModuleComponentDataValue | undefined;
  public dataValueIsNumbered: DocModuleComponentDataValue | undefined;

  private subs: Subscription[] = [];

  constructor(
    private docplateService: DocplateService,
    toastService: ToastService
  ) {
    super(docplateService, toastService);
  }

  ngAfterViewInit(): void {
    if (this.docModuleEditor) {
      this.dataValueHeader = this.createDataValue(
        this.keyHeader,
        this.valueDefaultHeader
      );
      this.dataValueHeaderNumber = this.createDataValue(
        this.keyHeaderNumber,
        this.getHeadingNumber()
      );
      this.dataValueIsPageBreak = this.createDataValue(
        this.keyIsPageBreak,
        this.valueDefaultIsPageBreak
      );
      this.dataValueIsNumbered = this.createDataValue(
        this.keyIsNumbered,
        this.valueDefaultIsNumbered
      );

      this.setTitleDataValue(this.dataValueHeader);

      if (!this.docModuleEditor.isEditable) {
        this.fcHeader.disable();
        this.fcIsPageBreak.disable();
        this.fcIsNumbered.disable();
      }

      this.fcHeader.setValue(this.dataValueHeader?.getValueDataValue());

      this.subs.push(
        this.fcHeader.valueChanges.subscribe((sub) => {
          this.markUnappliedChanges(DocModuleComponentBaseChangeType.Change);
        })
      );

      this.fcIsPageBreak.setValue(
        this.dataValueIsPageBreak?.getValueDataValue()
      );

      this.subs.push(
        this.fcIsPageBreak.valueChanges.subscribe((sub) => {
          this.markUnappliedChanges(DocModuleComponentBaseChangeType.Change);
        })
      );

      this.fcIsNumbered.setValue(this.dataValueIsNumbered?.getValueDataValue());

      this.subs.push(
        this.fcIsNumbered.valueChanges.subscribe((sub) => {
          this.markUnappliedChanges(DocModuleComponentBaseChangeType.Change);
        })
      );
    }
  }

  public openModule() {
    this.docplateService.setDocModuleCurrent(
      this.docModuleEditor!.docplateModule.uid
    );
  }

  protected override handleCancelChanges(): void {
    this.fcHeader.setValue(this.dataValueHeader?.getValueDataValue());
    this.fcIsPageBreak.setValue(this.dataValueIsPageBreak?.getValueDataValue());
  }

  protected override handleVersionChange(indexVersion: number): void {
    this.fcHeader.setValue(this.dataValueHeader!.getValue(indexVersion));
    this.fcIsPageBreak.setValue(
      this.dataValueIsPageBreak!.getValue(indexVersion)
    );
    this.fcIsNumbered.setValue(
      this.dataValueIsNumbered!.getValue(indexVersion)
    );
  }

  protected override handleApplyChanges(): void {
    this.dataValueHeader!.setValue(this.fcHeader.value);
    this.dataValueHeaderNumber!.setValue(this.getHeadingNumber());
    this.dataValueIsPageBreak!.setValue(this.fcIsPageBreak.value);
    this.dataValueIsNumbered!.setValue(this.fcIsNumbered.value);
  }

  protected override getNameModule(): string {
    return 'Paragraaf';
  }
  protected override getIsOpenable(): boolean {
    return true;
  }
}
