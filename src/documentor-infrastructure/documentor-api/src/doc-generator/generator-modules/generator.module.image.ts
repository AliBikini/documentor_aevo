import { FileChild, ImageRun, NumberValueElement, Paragraph, TextRun } from "docx";
import { GeneratorModule } from "./generator.module";
import axios from "axios";
import { DocplateModule, TDocplate, TDocplateData, TDocplateGenerate, TDocplateModule } from "../../../../../documentor-core/documentor-core";
import { TextCommandoService } from "src/text-commando/text.commando.service";
import { TextPreparerService, TTextSlice } from "../text-preparer/text.preparer.service";

export class GeneratorModuleImage extends GeneratorModule
{
    private textSubText: string;
    private imageUrl: string;
    private width: number;
    private height: number;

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

        const subText: string = docModule.getValue("subText");
        this.textSubText = await this.textPreparerService.getPreparedText(subText);
        this.imageUrl = docModule.getValue("url", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNdkNnSDVHSI8bYmY4EAtVBOeKyQBih6vuUg&s");
        this.width = docModule.getValue("width", 250);
        this.height = docModule.getValue("height", 250);

        await this.createCommandosInModule(subText);
    }

    public async generate(): Promise<FileChild[]> 
    {
        let response = await axios(this.imageUrl, { responseType: 'arraybuffer' })
        let buffer = Buffer.from(response.data, 'utf-8');

        const widthMax = 605;
        const heightMax = 900;

        this.width = Math.min(Math.max(this.width, 0), widthMax);
        this.height = Math.min(Math.max(this.height, 0), heightMax);

        let imageParagraph : Paragraph = new Paragraph({
            children: [
                new ImageRun({
                    data: buffer,
                    type: "jpg",
                    transformation: {
                        width: this.width,
                        height: this.height,
                    },
                    
                    // floating: {
                    //     allowOverlap: false,
                    //     horizontalPosition: {
                    //         align: "center"
                    //     },
                    //     verticalPosition: {
                    //         align: "center"
                    //     }
                    // }
                }),
            ]
        });



        let textParagraph: Paragraph = new Paragraph({
            numbering: {
                reference: "image-numbering",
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

        let breakParagraph : Paragraph = new Paragraph({
        });

        this.generated = [imageParagraph, textParagraph, breakParagraph];
        return this.generated;
    }
}