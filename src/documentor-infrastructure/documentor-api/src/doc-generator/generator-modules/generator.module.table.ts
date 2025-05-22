import { FileChild, Paragraph, ParagraphChild, Table, TableCell, TableRow, TextRun } from "docx";
import { GeneratorModule } from "./generator.module";
import { DocplateModule, TDocplate, TDocplateData, TDocplateGenerate, TDocplateModule } from "../../../../../documentor-core/documentor-core";
import { Logger } from "@nestjs/common";
import { TextPreparerService, TTextSlice } from "../text-preparer/text.preparer.service";
import { TextCommandoService } from "src/text-commando/text.commando.service";

export class GeneratorModuleTable extends GeneratorModule
{
    private cells: TTableCell[];
    private textSubText: string;

    constructor(docplateModule: TDocplateModule, docplateGenerate: TDocplateGenerate, textCommandoService: TextCommandoService, private textPreparerService: TextPreparerService)
    {
        super(docplateModule, docplateGenerate, textCommandoService);
    }

    public getOrderInitialize(): number 
    {
        return 0;
    }

    public getOrderGenerate(): number 
    {
        return 0;
    }
    
    public async initialize(): Promise<void> 
    {
        const docModule: DocplateModule = new DocplateModule(this.docplateModule);

        this.cells = docModule.getValue("cells", []);
        const subText: string = docModule.getValue("subText", '');
        this.textSubText = await this.textPreparerService.getPreparedText(subText);

        for (let index = 0; index < this.cells.length; index++) 
        {
            const cell = this.cells[index];
            await this.createCommandosInModule(cell.value);
        }

        await this.createCommandosInModule(subText);
    }

    public async generate(): Promise<FileChild[]> 
    {
        let rowCount = 0;

        for (let index = 0; index < this.cells.length; index++) {
            const element = this.cells[index];
            
            if (element.y + 1 > rowCount)
            {
                rowCount = element.y + 1;
            }
        }
        Logger.log("rowCount: " + rowCount);

        let columnCount = 0;

        for (let index = 0; index < this.cells.length; index++) {
            const element = this.cells[index];
            
            if (element.x + 1 > columnCount)
            {
                columnCount = element.x + 1;
            }
        }

        Logger.log("colCount: " + columnCount);

        const tableRows: TableRow[] = [];

        for (let indexRow = 0; indexRow < rowCount; indexRow++) 
        {
            const tableCells: TableCell[] = [];

            for (let indexColumn = 0; indexColumn < columnCount; indexColumn++) 
            {
                const cell: TTableCell | undefined = this.getCell(this.cells, indexColumn, indexRow);

                if (!cell)
                {
                    continue;
                }

                const textSlicesCell: TTextSlice[] = await this.textPreparerService.sliceAndPrepareText(cell.value, true);
                let childsCell : ParagraphChild[] = await this.textPreparerService.textSlicesToParagraphChilds(textSlicesCell);

                const tableCell: TableCell = new TableCell({
                    children:[
                        new Paragraph({
                            children: [
                                ...childsCell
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
                    text: this.textSubText,
                    italics: true,
                    size: '8pt',
                }),
            ]
        });

        let breakTable : Paragraph = new Paragraph({
        });

        let breakParagraph : Paragraph = new Paragraph({
        });

        this.generated = [table, textParagraph, breakParagraph];
        return this.generated;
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