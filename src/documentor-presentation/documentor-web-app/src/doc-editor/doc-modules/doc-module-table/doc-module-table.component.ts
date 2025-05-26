import { AfterViewInit, Component, OnDestroy } from '@angular/core';
import { DocModuleComponentBase, DocModuleComponentBaseChangeType, DocModuleComponentDataValue } from '../doc-module-component-base';
import { DocplateService } from '../../../services/docplate.service';
import { TDocModuleTableCell } from './doc-module-table-cell';
import { NgFor, NgIf } from '@angular/common';
import { TextAreaComponent } from '../text-area/text-area.component';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ToastService } from '../../../services/toast.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-doc-module-table',
  imports: [NgFor, NgIf, ReactiveFormsModule, FormsModule,
    TextAreaComponent
  ],
  templateUrl: './doc-module-table.component.html',
  styleUrl: './doc-module-table.component.scss'
})
export class DocModuleTableComponent extends DocModuleComponentBase implements AfterViewInit, OnDestroy
{
  public columnCount: number = 0;
  public rowCount: number = 0;
  public cells: TDocModuleTableCell[] = [];
  public fcSubText: FormControl = new FormControl();

  private dataValueCells: DocModuleComponentDataValue | undefined;
  private dataValueSubText: DocModuleComponentDataValue | undefined;

  private keyCells = "cells";
  private keySubText = "subText";

  private subs: Subscription[] = [];

  constructor (docplateService: DocplateService, toastService: ToastService)
  {
    super(docplateService, toastService);
  }

  public override ngOnDestroy(): void {
    super.ngOnDestroy();

    for (let index = 0; index < this.subs.length; index++) {
      const element = this.subs[index];
      element.unsubscribe();
    }

    this.subs = [];
  }

  ngAfterViewInit(): void 
  {
    this.dataValueCells = this.createDataValue(this.keyCells, <TDocModuleTableCell[]>[
      {
        x: 0,
        y: 0,
        value: '1'
      },
      {
        x: 1,
        y: 0,
        value: '2'
      },
      {
        x: 2,
        y: 0,
        value: '3'
      },
    ]);
    this.dataValueSubText = this.createDataValue(this.keySubText, '');

    this.cells = structuredClone(this.dataValueCells?.getValueDataValue());
    console.log(this.cells);

    this.updateRowAndColumnCount();
    this.fcSubText.setValue(this.dataValueSubText?.getValueDataValue());

    this.subs.push(this.fcSubText.valueChanges.subscribe((value: any) => {
      this.markUnappliedChanges(DocModuleComponentBaseChangeType.Change);
    }));

    this.setTitleDataValue(this.dataValueSubText);
  }

  private updateRowAndColumnCount()
  {
    this.rowCount = 0;
    this.columnCount = 0;

    for (let index = 0; index < this.cells.length; index++) {
      const element = this.cells[index];
      
      if (element.y + 1 > this.rowCount)
      {
        this.rowCount = element.y + 1;
      }

      if (element.x + 1 > this.columnCount)
      {
        this.columnCount = element.x + 1;
      }
    }

    console.log(this.rowCount);
    console.log(this.columnCount);
  }

  public getOrCreateCell(x: number, y: number) : TDocModuleTableCell
  {
    for (let index = 0; index < this.cells.length; index++) 
    {
      const cell: TDocModuleTableCell = this.cells[index];

      if (cell.x == x && cell.y == y)
      {
        return cell;
      }
    }

    const cellNew: TDocModuleTableCell = {
      x: x,
      y: y,
      value: ""
    }

    this.cells.push(cellNew);

    return cellNew;
  }

  public createRange(number: number) : number[]
  {
    if (number == -1)
    {
      return [];
    }
    
    return new Array(number).fill(0)
      .map((n, index) => index + 1);
  }

  onUpdateEditorContent(textAreaComponent: TextAreaComponent, cell: TDocModuleTableCell)
  {
    if (textAreaComponent.html)
    {
      cell.value = textAreaComponent.html;
    }
    else
    {
      cell.value = "";
    }

    this.markUnappliedChanges(DocModuleComponentBaseChangeType.Change);
  }

  public addRow()
  {
    this.rowCount++;
    
    if (this.columnCount == 0)
    {
      this.columnCount = 1;
    }

    this.markUnappliedChanges(DocModuleComponentBaseChangeType.Change);
  }

  public addColumn()
  {
    this.columnCount++;
  
    if (this.rowCount == 0)
    {
      this.rowCount = 1;
    }

    this.markUnappliedChanges(DocModuleComponentBaseChangeType.Change);
  }

  public removeRow(y: number)
  {
    console.log("row index:" + y);
    this.removeCellsWithAxisValue('y', y);
    this.markUnappliedChanges(DocModuleComponentBaseChangeType.Change);
  }

  public removeColumn(x: number)
  {
    console.log("col index:" + x);
    this.removeCellsWithAxisValue('x', x);
    this.markUnappliedChanges(DocModuleComponentBaseChangeType.Change);
  }

  private removeCellsWithAxisValue(axis: 'x' | 'y', axisValue: number)
  {
    const cellsToDelete: TDocModuleTableCell[] = [];
    const cellsNew = structuredClone(this.cells);
    console.log('del, axis: ' + axis + ", val: " + axisValue);

    for (let index = 0; index < cellsNew.length; index++) {
      const element = cellsNew[index];
      
      if (axis == 'x')
      {
        if (element.x == axisValue)
        {
          cellsToDelete.push(element);
        }
      }
      else
      {
        if (element.y == axisValue)
          {
            cellsToDelete.push(element);
          }
      }
    }

    for (let index = 0; index < cellsToDelete.length; index++) 
    {
      const element = cellsToDelete[index];
      const indexDelete = cellsNew.indexOf(element);
      cellsNew.splice(indexDelete, 1);
    }

    this.cells = cellsNew;

    if (axis == 'x')
    {
      for (let index = 0; index < this.cells.length; index++) {
        const element = this.cells[index];
        
        if (element.x > axisValue)
        {
          element.x--;
        }
      }

      this.columnCount--;
    }
    else
    {
      for (let index = 0; index < this.cells.length; index++) {
        const element = this.cells[index];
        
        if (element.y > axisValue)
        {
          element.y--;
        }
      }

      this.rowCount--;
    }

    this.handleTableStructureChange();
  }

  private handleTableStructureChange()
  {
    if (this.rowCount == 0 || this.columnCount == 0)
    {
      this.rowCount = 0;
      this.columnCount = 0;
      this.cells = [];
    }
  }

  protected override handleCancelChanges(): void 
  {
    this.cells = structuredClone(this.dataValueCells?.getValueDataValue());
    this.fcSubText?.setValue(this.dataValueSubText?.getValueDataValue());
    this.updateRowAndColumnCount();
  }

  protected override handleApplyChanges(): void {
    this.dataValueCells?.setValue(structuredClone(this.cells));
    this.dataValueSubText?.setValue(this.fcSubText.value);
    this.updateRowAndColumnCount();
  }

  protected override handleVersionChange(indexVersion: number): void {
    this.cells = structuredClone(this.dataValueCells?.getValue(indexVersion));
    this.fcSubText?.setValue(this.dataValueSubText?.getValue(indexVersion));
    this.updateRowAndColumnCount();
  }

  
  protected override getNameModule(): string {
    return 'Tabel';
  }
  protected override getIsOpenable(): boolean {
    return true;
  } 
}
