import { FileChild, Paragraph, Table, TableCell, TableRow, TextRun } from "docx";
import { GeneratorModule } from "./generator.module";
import { DocplateModule } from "../../../../../documentor-core/documentor-core";
import { HtmlToGeneratorModuleService } from "../html.to.generator.module.service";
import { Logger } from "@nestjs/common";
import { GeneratorModuleAlinea } from "./generator.module.alinea";

export class GeneratorModuleDesignChoices extends GeneratorModule
{
    protected async createFileChildren(): Promise<FileChild[]> 
    {
        const docModule: DocplateModule = new DocplateModule(this.docplateModule);
        
        let designChoices : TDesignChoice[] = docModule.getValue("designChoices", []);
        const htmlToGeneratorModuleService = new HtmlToGeneratorModuleService();
        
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

            const textRunsNumber = htmlToGeneratorModuleService.getTextRunsFromHTML(element.number);
            const textRunsDesignChoice = htmlToGeneratorModuleService.getTextRunsFromHTML(element.designChoice);
            const textRunsMotivation = htmlToGeneratorModuleService.getTextRunsFromHTML(element.motivation);
            
            const cellNumber = new TableCell({
                children: [
                    new Paragraph({
                        children: [
                            ...textRunsNumber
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
                            ...textRunsDesignChoice
                        ]
                    })
                ]
            });

            const cellMotivation = new TableCell({
                children: [
                    new Paragraph({
                        children: [
                            ...textRunsMotivation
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