import { FileChild, Paragraph, Table, TableCell, TableRow, TextRun } from "docx";
import { GeneratorModule } from "./generator.module";
import { DocplateModule, TDocplate, TDocplateData, TDocplateGenerate, TDocplateModule } from "../../../../../documentor-core/documentor-core";
import { TextPreparerService } from "../text-preparer/text.preparer.service";

export class GeneratorModuleDesignChoices extends GeneratorModule
{
    private designChoices: TDesignChoice[];
    private headingNumber: number;

    constructor(docplateModule: TDocplateModule, docplateGenerate: TDocplateGenerate, private textPreparerService: TextPreparerService)
    {
        super(docplateModule, docplateGenerate);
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
        this.designChoices = docModule.getValue("designChoices", []);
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
                                new TextRun('Nummer')
                            ]
                        })
                    ]
                }),
                new TableCell({
                    children: [
                        new Paragraph({
                            children: [
                                new TextRun('Ontwerpbeslissing')
                            ]
                        })
                    ]
                }),
                new TableCell({
                    children: [
                        new Paragraph({
                            children: [
                                new TextRun('Motivatie')
                            ]
                        })
                    ]
                })
            ],
            tableHeader: true
        });

        tableRows.push(headerRow);

        for (let index = 0; index < this.designChoices.length; index++) 
        {
            const designChoice = this.designChoices[index];

            const textSlicesNumber = await this.textPreparerService.sliceAndPrepareText(designChoice.number, true);
            const childsNumber = await this.textPreparerService.textSlicesToParagraphChilds(textSlicesNumber);

            const textSlicesDesignChoice = await this.textPreparerService.sliceAndPrepareText(designChoice.designChoice, true);
            const childsDesignChoice = await this.textPreparerService.textSlicesToParagraphChilds(textSlicesDesignChoice);

            const textSlicesMotivation = await this.textPreparerService.sliceAndPrepareText(designChoice.motivation, true);
            const childsMotivation = await this.textPreparerService.textSlicesToParagraphChilds(textSlicesMotivation);

            const cellNumber = new TableCell({
                children: [
                    new Paragraph({
                        children: [
                            ...childsNumber
                        ]
                    })
                ],
                width: {
                    size: '15%',
                    type: "pct"
                }
            });

            const cellDesignChoice = new TableCell({
                children: [
                    new Paragraph({
                        children: [
                            ...childsDesignChoice
                        ]
                    })
                ]
            });

            const cellMotivation = new TableCell({
                children: [
                    new Paragraph({
                        children: [
                            ...childsMotivation
                        ]
                    })
                ]
            });

            const tableRow: TableRow = new TableRow({
                children: [
                    cellNumber, cellDesignChoice, cellMotivation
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
                    text: 'Ontwerpbeslissingen',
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

        let header : Paragraph = new Paragraph({
            heading: headingCorrected,
            text: 'Systeembrede ontwerpbesluiten',
            numbering: {
                reference: "general-numbering",
                level: headingNumber - 1,
            },
            pageBreakBefore: true,
            children: [
            ]
        });

        let paragraph : Paragraph = new Paragraph({
            children: [
                new TextRun({
                    text: 'Om met behulp van de eisen tot een werkend ontwerp van systeem te komen, worden er een aantal ontwerpbeslissingen genomen: ',
                }),
                new TextRun({
                    break: 1
                })
            ]
        });

        let pageBreakParagraph : Paragraph = new Paragraph({
            pageBreakBefore: true
        });

        this.generated = [header, paragraph, table, subTextParagraph ];
        return this.generated;
    }
}

export type TDesignChoice =
{
    number: string;
    designChoice: string;
    motivation: string;
}