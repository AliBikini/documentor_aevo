import { AfterViewInit, Component } from '@angular/core';
import { DocModuleComponentBase, DocModuleComponentBaseChangeType, DocModuleComponentDataValue } from '../doc-module-component-base';
import { DocplateService } from '../../../services/docplate.service';
import { TDocModuleTableCell } from './doc-module-table-cell';
import { NgFor, NgIf } from '@angular/common';
import { TextAreaComponent } from '../text-area/text-area.component';

@Component({
  selector: 'app-doc-module-table',
  imports: [NgFor, NgIf,
    TextAreaComponent
  ],
  templateUrl: './doc-module-table.component.html',
  styleUrl: './doc-module-table.component.scss'
})
export class DocModuleTableComponent extends DocModuleComponentBase implements AfterViewInit
{
  public columnCount: number = 0;
  public rowCount: number = 0;
  public cells: TDocModuleTableCell[] = [];

  private dataValueColumnCount: DocModuleComponentDataValue | undefined;
  private dataValueRowCount: DocModuleComponentDataValue | undefined;
  private dataValueCells: DocModuleComponentDataValue | undefined;

  private keyColumnCount = "columnCount";
  private keyRowCount = "rowCount";
  private keyCells = "cells";

  constructor (docplateService: DocplateService)
  {
    super(docplateService);
  }

  ngAfterViewInit(): void 
  {
    this.dataValueColumnCount = this.createDataValue(this.keyColumnCount, 3);
    this.dataValueRowCount = this.createDataValue(this.keyRowCount, 1);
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

    this.columnCount = this.dataValueColumnCount?.getValueDataValue();
    this.rowCount = this.dataValueRowCount?.getValueDataValue();
    this.cells = structuredClone(this.dataValueCells?.getValueDataValue());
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

  public createRange(number: number){
    // return new Array(number);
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
    this.markUnappliedChanges(DocModuleComponentBaseChangeType.Change);
  }

  public addColumn()
  {
    this.columnCount++;
    this.markUnappliedChanges(DocModuleComponentBaseChangeType.Change);
  }

  public removeRow(x: number)
  {
    this.removeCellsWithAxisValue('x', x);
  }

  public removeColumn(y: number)
  {
    this.removeCellsWithAxisValue('y', y);
  }

  private removeCellsWithAxisValue(axis: 'x' | 'y', axisValue: number)
  {
    const cellsNew = this.cells;

    for (let index = 0; index < this.cells.length; index++) {
      const element = this.cells[index];
      
      if (axis == 'x')
      {
        if (element.x == axisValue)
        {
          const indexDelete = cellsNew.indexOf(element);
          cellsNew.splice(indexDelete, 1);
        }
      }
      else
      {
        if (element.y == axisValue)
          {
            const indexDelete = cellsNew.indexOf(element);
            cellsNew.splice(indexDelete, 1);
          }
      }
    }

    this.cells = cellsNew;
  }

  protected override handleCancelChanges(): void 
  {
    this.columnCount = this.dataValueColumnCount?.getValueDataValue();
    this.rowCount = this.dataValueRowCount?.getValueDataValue();
    this.cells = structuredClone(this.dataValueCells?.getValueDataValue());
  }

  protected override handleApplyChanges(): void {
    this.dataValueColumnCount?.setValue(this.columnCount);
    this.dataValueRowCount?.setValue(this.rowCount);
    this.dataValueCells?.setValue(structuredClone(this.cells));
  }

  protected override handleVersionChange(indexVersion: number): void {
    this.columnCount = this.dataValueColumnCount?.getValue(indexVersion);
    this.rowCount = this.dataValueRowCount?.getValue(indexVersion);
    this.cells = structuredClone(this.dataValueCells?.getValue(indexVersion));
  }
}
