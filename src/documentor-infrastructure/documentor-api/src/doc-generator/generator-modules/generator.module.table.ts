import { FileChild, Paragraph, Table, TableCell, TableRow, TextRun } from "docx";
import { GeneratorModule } from "./generator.module";
import { DocplateModule } from "../../../../../documentor-core/documentor-core";
import { Logger } from "@nestjs/common";

export class GeneratorModuleTable extends GeneratorModule
{
    override async createFileChildren(): Promise<FileChild[]>
    {
        const docModule: DocplateModule = new DocplateModule(this.docplateModule);

        let cells : TTableCell[] = docModule.getValue("cells", []);
        let rowCount : number = docModule.getValue("rowCount", 0);
        let columnCount : number = docModule.getValue("rowCount", 0);

        const tableRows: TableRow[] = [];

        for (let indexRow = 0; indexRow < rowCount; indexRow++) 
        {
            const tableCells: TableCell[] = [];

            for (let indexColumn = 0; indexColumn < columnCount; indexColumn++) 
            {
                const cell: TTableCell | undefined = this.getCell(cells, indexColumn, indexRow);

                if (!cell)
                {
                    continue;
                }

                const tableCell: TableCell = new TableCell({
                    children:[
                        new Paragraph({
                            text: cell.value
                        })
                    ]
                });

                tableCells.push(tableCell);
            }

            const row: TableRow = new TableRow({
                children: tableCells
            });

            tableRows.push(row);
        }

        const table: Table = new Table({
            rows: tableRows
        });

        return [table];
    }

    private getCell(cells: TTableCell[], x: number, y: number) : TTableCell | undefined
    {
        for (let index = 0; index < cells.length; index++) 
        {
            const cell: TTableCell = cells[index];
            
            if (cell.x == x && cell.y == y)
            {
                return cell;
            }
        }

        return undefined;
    }
}

export type TTableCell = 
{
    x: number;
    y: number;
    value: any;
}