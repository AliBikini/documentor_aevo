import { FileChild, Paragraph, Table, TableCell, TableRow, TextRun } from "docx";
import { GeneratorModule } from "./generator.module";
import { DocplateModule, TDocplate, TDocplateModule } from "../../../../../documentor-core/documentor-core";
import { HtmlToGeneratorModuleService } from "../html.to.generator.module.service";

export class GeneratorModuleDesignChoices extends GeneratorModule
{
    constructor(docplateModule: TDocplateModule, docplate: TDocplate, private htmlToGeneratorModuleService: HtmlToGeneratorModuleService)
    {
        super(docplateModule, docplate);
    }

    protected async createFileChildren(): Promise<FileChild[]> 
    {
        const docModule: DocplateModule = new DocplateModule(this.docplateModule);
        
        let designChoices : TDesignChoice[] = docModule.getValue("designChoices", []);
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

        for (let index = 0; index < designChoices.length; index++) 
        {
            const element = designChoices[index];

            const childsNumber = await this.htmlToGeneratorModuleService.getParagraphChildsFromHTML(element.number, this.docplate);
            const childsDesignChoice = await this.htmlToGeneratorModuleService.getParagraphChildsFromHTML(element.designChoice, this.docplate);
            const childsMotivation = await this.htmlToGeneratorModuleService.getParagraphChildsFromHTML(element.motivation, this.docplate);
            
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

        let headingNumber : number | undefined = docModule.getValue("headerNumber", 1);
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

        return [header, paragraph, table, subTextParagraph ];
    }
}

export type TDesignChoice =
{
    number: string;
    designChoice: string;
    motivation: string;
}