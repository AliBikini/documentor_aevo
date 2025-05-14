import { FileChild, PageReference, Paragraph, Table, TableCell, TableRow, TextRun } from "docx";
import { GeneratorModule } from "./generator.module";
import { TDocplate, TDocplateModule, TRequirement } from "../../../../../documentor-core/documentor-core";
import { GeneratorService } from "../generator.service";
import { IRequirementService } from "src/requirement-data/irequirement.service";
import { Logger } from "@nestjs/common";

export class GeneratorModuleReqIndex extends GeneratorModule
{
    constructor(docplateModule: TDocplateModule, docplate: TDocplate, private generatorService: GeneratorService, private requirementService: IRequirementService)
    {
        super(docplateModule, docplate);
    }

    public getOrderInitialize(): number 
    {
        return 1;
    }

    public async initialize(): Promise<void> 
    {
        
    }

    public async generate(): Promise<FileChild[]> 
    {
        return [];

        // const tableRows: TableRow[] = [];
        
        // const headerRow: TableRow = new TableRow({
        //     children: [
        //         new TableCell({
        //             children: [
        //                 new Paragraph({
        //                     children: [
        //                         new TextRun('Eis ID')
        //                     ]
        //                 })
        //             ]
        //         }),
        //         new TableCell({
        //             children: [
        //                 new Paragraph({
        //                     children: [
        //                         new TextRun('Eis titel')
        //                     ]
        //                 })
        //             ]
        //         }),
        //         new TableCell({
        //             children: [
        //                 new Paragraph({
        //                     children: [
        //                         new TextRun('Plaats in document')
        //                     ]
        //                 })
        //             ]
        //         })
        //     ],
        //     tableHeader: true
        // });
        
        // tableRows.push(headerRow);
        // const bookmarks: TBookmark[] = this.generatorService.getJobCurrent().getBookmarks();

        // for (let index = 0; index < bookmarks.length; index++) 
        // {
        //     const bookmark = bookmarks[index];

        //     if (bookmark.tag != 'req')
        //     {
        //         continue;
        //     }

        //     const req: TRequirement | undefined = await this.requirementService.get(bookmark.id);

        //     Logger.debug("reqBookmarkContent:");
        //     Logger.debug(bookmark);

        //     if (req == undefined)
        //     {
        //         continue;
        //     }

        //     const cellId = new TableCell({
        //         children: [
        //             new Paragraph({
        //                 children: [
        //                     new TextRun({text: req.id})
        //                 ]
        //             })
        //         ],
        //         width: {
        //             size: '15%',
        //             type: "pct"
        //         }
        //     });

        //     const cellTitle = new TableCell({
        //         children: [
        //             new Paragraph({
        //                 children: [
        //                     new TextRun({text: req.title})
        //                 ]
        //             })
        //         ]
        //     });

        //     const cellReference = new TableCell({
        //         children: [
        //             new Paragraph({
        //                 children:[
        //                     new PageReference(bookmark.id)
        //                 ]
        //             })
        //         ]
        //     });

        //     const tableRow: TableRow = new TableRow({
        //         children: [
        //             cellId, cellTitle, cellReference
        //         ]
        //     });

        //     tableRows.push(tableRow);
        // }

        // const table: Table = new Table({
        //     rows: tableRows,
        //     width: {
        //         size: '100%',
        //     },
        // });

        // let subTextParagraph: Paragraph = new Paragraph({
        //     numbering: {
        //         reference: "table-numbering",
        //         level: 0,
        //     },

        //     children: [
        //         new TextRun({
        //             text: 'Eisen index tabel',
        //             italics: true,
        //             size: '8pt',
        //         }),
        //     ]
        // });

        // return [ table, subTextParagraph ];
    }
}