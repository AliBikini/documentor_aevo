import { FileChild, InternalHyperlink, PageReference, Paragraph, ParagraphChild, Table, TableCell, TableRow, TextRun } from "docx";
import { GeneratorModule } from "./generator.module";
import { DocplateModule, TDocplate, TDocplateData, TDocplateGenerate, TDocplateModule, TRequirement } from "../../../../../documentor-core/documentor-core";
import { GeneratorService } from "../generator.service";
import { IRequirementService } from "src/requirement-data/irequirement.service";
import { InternalServerErrorException, Logger } from "@nestjs/common";
import { TTextSliceBookmark } from "../text-preparer/text.preparer.service";
import { TextCommandoService } from "src/text-commando/text.commando.service";

export class GeneratorModuleReqIndex extends GeneratorModule
{
    private headingNumber: number;

    constructor(docplateModule: TDocplateModule, docplateGenerate: TDocplateGenerate, textCommandoService: TextCommandoService, private generatorService: GeneratorService, private requirementService: IRequirementService)
    {
        super(docplateModule, docplateGenerate, textCommandoService);
    }

    public getOrderInitialize(): number 
    {
        return 1;
    }

    public getOrderGenerate(): number 
    {
        return 1;
    }
    
    public async initialize(): Promise<void> 
    {
        const docModule: DocplateModule = new DocplateModule(this.docplateModule);
        this.headingNumber = docModule.getValue("headerNumber", 1);
    }

    public async generate(): Promise<FileChild[]> 
    {
        const tableRows: TableRow[] = [];
        
        const headerRow: TableRow = new TableRow({
            children: [
                new TableCell({
                    children: [
                        new Paragraph({
                            children: [
                                new TextRun({text: 'Eis ID', bold : true})
                            ]
                        })
                    ]
                }),
                new TableCell({
                    children: [
                        new Paragraph({
                            children: [
                                new TextRun({text: 'Eis titel', bold : true})
                            ]
                        })
                    ],
                    width: {
                        size: '50%',
                        type: "pct"
                    }
                }),
                new TableCell({
                    children: [
                        new Paragraph({
                            children: [
                                new TextRun({text: 'Pagina Referentie(s)', bold : true})
                            ]
                        })
                    ]
                })
            ],
            tableHeader: true
        });
        
        tableRows.push(headerRow);

        const bookmarks: TTextSliceBookmark[] = this.generatorService.getJobCurrent().getAllBookmarks();
        const reqs: TRequirement[] = [];

        for (let index = 0; index < bookmarks.length; index++) 
        {
            const bookmark = bookmarks[index];

            if (bookmark.tag != 'req')
            {
                continue;
            }

            const req: TRequirement | undefined = bookmark.data[0];

            if (req != undefined)
            {
                if (reqs.indexOf(req) == -1)
                {
                    reqs.push(req);
                }
            }
        }

        for (let iReq = 0; iReq < reqs.length; iReq++) 
        {
            const req = reqs[iReq];
            const bookmarksWithReq: TTextSliceBookmark[] = [];
            
            for (let iBookmark = 0; iBookmark < bookmarks.length; iBookmark++) 
            {
                const bookmark = bookmarks[iBookmark];
                const reqBookmark: TRequirement | undefined = bookmark.data[0];

                if (reqBookmark != undefined)
                {
                    if (reqBookmark == req)
                    {
                        bookmarksWithReq.push(bookmark);
                    }
                }
            }

            const cellId = new TableCell({
                children: [
                    new Paragraph({
                        children: [
                            new TextRun({text: req.code})
                        ]
                    })
                ]
            });

            const cellTitle = new TableCell({
                children: [
                    new Paragraph({
                        children: [
                            new TextRun({text: req.title})
                        ]
                    })
                ]
            });

            const paragraphChildrenBookmarks: ParagraphChild[] = [];

            for (let index = 0; index < bookmarksWithReq.length; index++) 
            {
                if (index != 0)
                {
                    paragraphChildrenBookmarks.push(new TextRun({text: ', '}));
                }

                const bookmark = bookmarksWithReq[index];

                const fileChild = new InternalHyperlink({
                    anchor: bookmark.id,
                        children: [
                        new TextRun({
                            children: [new PageReference(bookmark.id)],
                            color: "006eff",
                            bold: true,
                            underline: {
                                color: "006eff",
                                type: "single"
                            }
                        })
                    ],
                });

                paragraphChildrenBookmarks.push(fileChild);
            }

            const cellReference = new TableCell({
                children: [
                    new Paragraph({
                        children:[
                            ...paragraphChildrenBookmarks
                        ]
                    })
                ]
            });

            const tableRow: TableRow = new TableRow({
                children: [
                    cellId, cellTitle, cellReference
                ]
            });

            tableRows.push(tableRow);
        }

        const table: Table = new Table({
            rows: tableRows,
            width: {
                size: '100%',
            }
        });

        let subTextParagraph: Paragraph = new Paragraph({
            numbering: {
                reference: "table-numbering",
                level: 0,
            },

            children: [
                new TextRun({
                    text: 'Eisen index tabel',
                    italics: true,
                    size: '8pt',
                }),
            ]
        });

        let headingNumber : number | undefined = this.headingNumber;
        let headingCorrected : any = "Heading1";

        if (headingNumber != undefined)
        {
            headingCorrected = "Heading" + headingNumber;
        }

        let paragraph : Paragraph = new Paragraph({
            heading: headingCorrected,
            text: 'Referentie voor verificatie eisen',
            numbering: {
                reference: "general-numbering",
                level: headingNumber - 1,
            },
            pageBreakBefore: true,
            children: [
            ]
        });

        this.generated = [ paragraph, subTextParagraph, table ];
        return this.generated;
    }
}