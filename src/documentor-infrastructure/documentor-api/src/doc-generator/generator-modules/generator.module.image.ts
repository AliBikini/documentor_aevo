import { FileChild, ImageRun, Paragraph, TextRun } from "docx";
import { GeneratorModule } from "./generator.module";
import axios from "axios";
import { DocplateModule, TDocplate, TDocplateModule } from "../../../../../documentor-core/documentor-core";
import { InjectorService } from "src/injector/injector.service";

export class GeneratorModuleImage extends GeneratorModule
{
    constructor(docplateModule: TDocplateModule, docplate: TDocplate, private injectorService: InjectorService)
    {
        super(docplateModule, docplate);
    }

    override async createFileChildren(): Promise<FileChild[]> 
    {
        const docModule: DocplateModule = new DocplateModule(this.docplateModule);

        let text : string = docModule.getValue("subText");
        let imageUrl : string = docModule.getValue("url", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNdkNnSDVHSI8bYmY4EAtVBOeKyQBih6vuUg&s");
        let width : number = docModule.getValue("width", 250);
        let height : number = docModule.getValue("height", 250);
        let response = await axios(imageUrl, { responseType: 'arraybuffer' })
        let buffer = Buffer.from(response.data, 'utf-8');

        text = await this.injectorService.processText(text, this.docplate);

        const widthMax = 605;
        const heightMax = 900;

        width = Math.min(Math.max(width, 0), widthMax);
        height = Math.min(Math.max(height, 0), heightMax);

        let imageParagraph : Paragraph = new Paragraph({
            children: [
                new ImageRun({
                    data: buffer,
                    type: "jpg",
                    transformation: {
                        width: width,
                        height: height,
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
                    text: text,
                    italics: true,
                    size: '8pt',
                }),
            ]
        });

        let breakParagraph : Paragraph = new Paragraph({
        });

        return [imageParagraph, textParagraph, breakParagraph];
    }
}