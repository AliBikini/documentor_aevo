import { FileChild, Paragraph, Table, TableCell, TableRow, TextRun } from "docx";
import { GeneratorModule } from "./generator.module";
import { DocplateModule } from "../../../../../documentor-core/documentor-core";
import { Logger } from "@nestjs/common";
import { HtmlToGeneratorModuleService } from "../html.to.generator.module.service";

export class GeneratorModuleTable extends GeneratorModule
{
    override async createFileChildren(): Promise<FileChild[]>
    {
        const docModule: DocplateModule = new DocplateModule(this.docplateModule);

        let cells : TTableCell[] = docModule.getValue("cells", []);
        let subText : string = docModule.getValue("subText", '');
        Logger.log("cells: ");
        Logger.log(cells);

        let rowCount = 0;

        for (let index = 0; index < cells.length; index++) {
            const element = cells[index];
            
            if (element.y + 1 > rowCount)
            {
                rowCount = element.y + 1;
            }
        }
        Logger.log("rowCount: " + rowCount);

        let columnCount = 0;

        for (let index = 0; index < cells.length; index++) {
            const element = cells[index];
            
            if (element.x + 1 > columnCount)
            {
                columnCount = element.x + 1;
            }
        }

        Logger.log("colCount: " + columnCount);

        const tableRows: TableRow[] = [];
        const htmlToGeneratorModuleService = new HtmlToGeneratorModuleService();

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

                const texts = htmlToGeneratorModuleService.getGeneratorModuleTextsFromHTML(cell.value);

                let textRuns : TextRun[] = [];

                texts.forEach(element => {
                    textRuns.push(new TextRun({
                        text : element.text,
                        bold : element.isBold,
                        italics : element.isItalics,
                        break : element.break,
                    }));
                });

                const tableCell: TableCell = new TableCell({
                    children:[
                        new Paragraph({
                            children: [
                                ...textRuns
                            ]
                        })
                    ]
                });

                tableCells.push(tableCell);
            }

            const isHeader: boolean = indexRow == 0 ? true : false;

            const row: TableRow = new TableRow({
                children: tableCells,
            });

            tableRows.push(row);
        }

        Logger.log("rows: " + tableRows.length);

        const table: Table = new Table({
            rows: tableRows,
            width: {
                size: '100%',
            },
        });

        let textParagraph: Paragraph = new Paragraph({
            numbering: {
                reference: "table-numbering",
                level: 0,
            },

            children: [
                new TextRun({
                    text: subText,
                    italics: true,
                    size: '8pt',
                }),
            ]
        });

        let breakTable : Paragraph = new Paragraph({
        });

        let breakParagraph : Paragraph = new Paragraph({
        });

        return [table, textParagraph, breakParagraph];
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