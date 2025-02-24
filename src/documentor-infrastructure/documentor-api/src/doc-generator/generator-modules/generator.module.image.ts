import { FileChild, ImageRun, Paragraph, TextRun } from "docx";
import { GeneratorModule } from "./generator.module";
import axios from "axios";
import { TemplateDocModule } from "../../../../../documentor-core/documentor-core";

export class GeneratorModuleImage extends GeneratorModule
{
    override async createFileChildren(): Promise<FileChild[]> 
    {
        const docModule: TemplateDocModule = new TemplateDocModule(this.templateDocModule);

        let text : string = docModule.getValue("text");
        let imageUrl : string = docModule.getValue("url", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNdkNnSDVHSI8bYmY4EAtVBOeKyQBih6vuUg&s");
        let width : number = docModule.getValue("width", 250);
        let height : number = docModule.getValue("height", 250);
        let response = await axios(imageUrl, { responseType: 'arraybuffer' })
        let buffer = Buffer.from(response.data, 'utf-8');

        let imageParagraph : Paragraph = new Paragraph({
            children: [
                new ImageRun({
                    data: buffer,
                    type: "jpg",
                    transformation: {
                        width: width,
                        height: height,
                    },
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