import { AfterViewInit, Component, OnInit } from '@angular/core';
import {
  DocModuleComponentBase,
  DocModuleComponentBaseChangeType,
  DocModuleComponentDataValue,
} from '../doc-module-component-base';
import { NgFor } from '@angular/common';
import { FormsModule, NgModel } from '@angular/forms';
import { TextAreaComponent } from '../text-area/text-area.component';

@Component({
  selector: 'app-doc-module-design-choices',
  imports: [NgFor, FormsModule, TextAreaComponent],
  templateUrl: './doc-module-design-choices.component.html',
  styleUrl: './doc-module-design-choices.component.scss',
})
export class DocModuleDesignChoicesComponent
  extends DocModuleComponentBase
  implements AfterViewInit
{
  public designChoices: TDesignChoice[] = [];

  private dataValueDesignChoices: DocModuleComponentDataValue | undefined;
  private keyDesignChoices = 'designChoices';
  private dataValueHeaderNumber: DocModuleComponentDataValue | undefined;
  private keyHeaderNumber = 'headerNumber';
  private dataValueText: DocModuleComponentDataValue | undefined;
  private keyText = 'text';
  protected text: string = '';

  ngAfterViewInit(): void {
    this.dataValueDesignChoices = this.createDataValue(this.keyDesignChoices, <
      TDesignChoice[]
    >[
      {
        designChoice: '',
        motivation: '',
        number: '',
        reqReference: '',
      },
    ]);

    this.dataValueHeaderNumber = this.createDataValue(
      this.keyHeaderNumber,
      this.getHeadingNumber()
    );

    this.designChoices = structuredClone(
      this.dataValueDesignChoices?.getValueDataValue()
    );

    this.dataValueText = this.createDataValue(
      this.keyText,
      'Om met behulp van de eisen tot een werkend ontwerp van systeem te komen, worden er een aantal ontwerpbeslissingen genomen: '
    );

    this.text = this.dataValueText.getValueDataValue();
  }

  public addRow() {
    this.designChoices.push({
      designChoice: '',
      motivation: '',
      number: '',
      reqReference: '',
    });

    this.markUnappliedChanges(DocModuleComponentBaseChangeType.Change);
  }

  public removeRow(designChoice: TDesignChoice) {
    const indexRow = this.designChoices.indexOf(designChoice);
    this.designChoices.splice(indexRow, 1);
    this.markUnappliedChanges(DocModuleComponentBaseChangeType.Change);
  }

  public onUpdateEditorContentText(textAreaComponent: TextAreaComponent) {
    this.text = textAreaComponent.html!;
    this.markUnappliedChanges(DocModuleComponentBaseChangeType.Change);
  }

  public onUpdateEditorContentDesignChoice(
    textAreaComponent: TextAreaComponent,
    designChoice: TDesignChoice,
    valueChanged: 'number' | 'designChoice' | 'motivation' | 'reqReference'
  ) {
    switch (valueChanged) {
      case 'number':
        designChoice.number = textAreaComponent.html!;
        break;
      case 'designChoice':
        designChoice.designChoice = textAreaComponent.html!;
        break;
      case 'motivation':
        designChoice.motivation = textAreaComponent.html!;
        break;
      case 'reqReference':
        designChoice.reqReference = textAreaComponent.html!;
        break;

      default:
        break;
    }

    this.markUnappliedChanges(DocModuleComponentBaseChangeType.Change);
  }

  public changeMade() {
    this.markUnappliedChanges(DocModuleComponentBaseChangeType.Change);
  }

  protected override handleCancelChanges(): void {
    this.designChoices = structuredClone(
      this.dataValueDesignChoices?.getValueDataValue()
    );
    this.text = this.dataValueText?.getValueDataValue();
  }
  protected override handleApplyChanges(): void {
    this.dataValueDesignChoices?.setValue(this.designChoices);
    this.dataValueHeaderNumber?.setValue(this.getHeadingNumber());
    this.dataValueText?.setValue(this.text);
  }

  protected override handleVersionChange(indexVersion: number): void {
    this.designChoices = structuredClone(
      this.dataValueDesignChoices?.getValue(indexVersion)
    );
    this.text = this.dataValueText?.getValue(indexVersion);
  }

  protected override getNameModule(): string {
    return 'Ontwerpbeslissingen';
  }
  protected override getIsOpenable(): boolean {
    return true;
  }
}

export type TDesignChoice = {
  number: string;
  designChoice: string;
  motivation: string;
  reqReference: string;
};
