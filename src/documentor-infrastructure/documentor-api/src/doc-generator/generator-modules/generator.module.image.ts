import { FileChild, ImageRun, Paragraph, TextRun } from "docx";
import { GeneratorModule } from "./generator.module";
import axios from "axios";

export class GeneratorModuleImage extends GeneratorModule
{
    override async createFileChildren(): Promise<FileChild[]> 
    {
        let text : string = this.templateDocModule.getValue("text");
        let imageUrl : string = this.templateDocModule.getValue("url", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNdkNnSDVHSI8bYmY4EAtVBOeKyQBih6vuUg&s");
        let width : number = this.templateDocModule.getValue("width", 250);
        let height : number = this.templateDocModule.getValue("height", 250);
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