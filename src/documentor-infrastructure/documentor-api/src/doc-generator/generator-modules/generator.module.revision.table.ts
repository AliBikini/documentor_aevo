import { FileChild, Paragraph, Table, TableCell, TableRow, TextRun } from "docx";
import { GeneratorModule } from "./generator.module";
import { DocplateModule, TDocplate, TDocplateData, TDocplateGenerate, TDocplateModule, TDocplateRevision } from "../../../../../documentor-core/documentor-core";
import { TextPreparerService } from "../text-preparer/text.preparer.service";
import { Logger } from "@nestjs/common";
import { RevisionType } from "../../../../../documentor-core/domain/entities/enums";
import { TextCommandoService } from "src/text-commando/text.commando.service";

export class GeneratorModuleRevisionTable extends GeneratorModule
{
    private headingNumber: number;
    private revisionsIncluded: TDocplateRevision[];

    constructor(docplateModule: TDocplateModule, docplateGenerate: TDocplateGenerate, textCommandoService: TextCommandoService, private textPreparerService: TextPreparerService)
    {
        super(docplateModule, docplateGenerate, textCommandoService);
    }

    public getOrderInitialize(): number {
        return 1;
    }
    public getOrderGenerate(): number {
        return 1;
    }

    public async initialize(): Promise<void> 
    {
        const docplateModule = new DocplateModule(this.docplateModule);
        this.headingNumber = docplateModule.getValue('headingNumber', 1);

        this.revisionsIncluded = [];
        let indexRevisionMax = Number.POSITIVE_INFINITY;

        if (this.docplateGenerate.revision)
        {
            indexRevisionMax = this.docplateGenerate.revision.index;
        }

        for (let index = 0; index < this.docplateGenerate.docplate.revisions.length; index++) 
        {
            const revision = this.docplateGenerate.docplate.revisions[index];
            
            if (revision.isIncluded && revision.index <= indexRevisionMax)
            {
                this.revisionsIncluded.push(revision);
            }
        }
    }

    private getHighest

    public async generate(): Promise<FileChild[]> 
    {
        const tableRows: TableRow[] = [];
        
        const headerRow: TableRow = new TableRow({
            children: [
                new TableCell({
                    children: [
                        new Paragraph({
                            children: [
                                new TextRun({text: 'Revisie', bold: true})
                            ]
                        })
                    ]
                }),
                new TableCell({
                    children: [
                        new Paragraph({
                            children: [
                                new TextRun({text: 'Datum', bold: true})
                            ]
                        })
                    ]
                }),
                new TableCell({
                    children: [
                        new Paragraph({
                            children: [
                                new TextRun({text: 'Status', bold: true})
                            ]
                        })
                    ]
                }),
                new TableCell({
                    children: [
                        new Paragraph({
                            children: [
                                new TextRun({text: 'Omschrijving', bold: true})
                            ]
                        })
                    ]
                })
            ],
            tableHeader: true
        });
        
        tableRows.push(headerRow);

        for (let index = 0; index < this.revisionsIncluded.length; index++) 
        {
            const revision = this.revisionsIncluded[index];

            const textSlicesCode = await this.textPreparerService.sliceAndPrepareText(revision.code, true);
            const childsCode = await this.textPreparerService.textSlicesToParagraphChilds(textSlicesCode);

            const textSlicesDescription = await this.textPreparerService.sliceAndPrepareText(revision.description, true);
            const childsDescription = await this.textPreparerService.textSlicesToParagraphChilds(textSlicesDescription);

            const cellCode = new TableCell({
                children: [
                    new Paragraph({
                        children: [
                            new TextRun(revision.code)
                        ]
                    })
                ]
            });

            const cellDescription = new TableCell({
                children: [
                    new Paragraph({
                        children: [
                            new TextRun(revision.description)
                        ]
                    })
                ]
            });

            const date = new Date(revision.date);

            const cellDatum = new TableCell({
                children: [
                    new Paragraph({
                        children: [
                            new TextRun(date.toLocaleDateString())
                        ]
                    })
                ]
            });

            let typeName = '';

            switch (revision.revisionType) {
                case RevisionType.concept:
                    typeName = "Concept";
                    break;
                case RevisionType.definitive:
                    typeName = "Definitief";
                    break;
                default:
                    break;
            }

            const cellStatus = new TableCell({
                children: [
                    new Paragraph({
                        children: [
                            new TextRun(typeName)
                        ]
                    })
                ]
            });

            const tableRow: TableRow = new TableRow({
                children: [
                    cellCode, cellDatum, cellStatus, cellDescription
                ]
            });

            tableRows.push(tableRow);
        }

        const table: Table = new Table({
            rows: tableRows,
            width: {
                size: '100%',
            },
        });

        let subTextParagraph: Paragraph = new Paragraph({
            numbering: {
                reference: "table-numbering",
                level: 0,
            },

            children: [
                new TextRun({
                    text: 'Revisie Historie',
                    italics: true,
                    size: '8pt',
                }),
            ]
        });

        let headingCorrected : any = "Heading" + this.headingNumber;

        let header : Paragraph = new Paragraph({
            heading: headingCorrected,
            text: 'Revisie Historie',
            numbering: {
                reference: "general-numbering",
                level: this.headingNumber - 1,
            },
            pageBreakBefore: true,
            children: []
        });

        // let paragraph : Paragraph = new Paragraph({
        //     children: [
        //         new TextRun({
        //             text: 'Om met behulp van de eisen tot een werkend ontwerp van systeem te komen, worden er een aantal ontwerpbeslissingen genomen: ',
        //         }),
        //         new TextRun({
        //             break: 1
        //         })
        //     ]
        // });

        let pageBreakParagraph : Paragraph = new Paragraph({
            pageBreakBefore: true
        });

        this.generated = [header, table, subTextParagraph ];
        return this.generated;
    }
}