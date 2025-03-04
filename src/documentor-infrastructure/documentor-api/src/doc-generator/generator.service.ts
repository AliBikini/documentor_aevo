import { Document, Packer, Paragraph, ImageRun, HorizontalPositionRelativeFrom, HorizontalPositionAlign, VerticalPositionRelativeFrom, VerticalPositionAlign, TextRun, UnderlineType, AlignmentType, HeadingLevel, Spacing, FileChild, LevelFormat, TableOfContents } from "docx";
import * as fs from "fs";
import axios from 'axios';
import { TemplateDoc, TemplateDocModule, TModule, TTemplateDoc, TTemplateDocModule } from "../../../../documentor-core/documentor-core";
import { GeneratorModule } from "./generator-modules/generator.module";
import { GeneratorModuleFactory } from "./generator-module-factory";
import { GeneratorModuleParagraph } from "./generator-modules/generator.module.paragraph";
import { Inject, Logger } from "@nestjs/common";
import { IModuleService } from "src/module-data/imodule.service";

export class GeneratorService
{
    generatorModuleFactory: GeneratorModuleFactory;
    private modules: TModule[] = [];

    constructor(@Inject('IModuleService')private moduleService: IModuleService)
    {
        this.generatorModuleFactory = new GeneratorModuleFactory();
    }

    public async createDoc(templateDoc : TTemplateDoc)
    {
        this.modules = await this.moduleService.getAll();
        let fileChildren : FileChild[] = [];
        
        for (let val of templateDoc.docModules) 
        {
            await this.handleDocModule(val, templateDoc, fileChildren);
        }

        const doc = new Document({
            creator: "Generator",
            title: templateDoc.name,
            description: "This document was generated",

            styles: {

            },

            numbering: {
                config : [{
                    reference: "generator-numbering",
                    levels: [
                        {
                            level: 0,
                            text: "%1",
                            alignment: AlignmentType.START,
                            format: "decimal"
                        },
                        {
                            level: 1,
                            text: "%1.%2",
                            alignment: AlignmentType.START,
                            format: "decimal"
                        }
                        ,
                        {
                            level: 2,
                            text: "%1.%2.%3",
                            alignment: AlignmentType.START,
                            format: "decimal"
                        }
                        ,
                        {
                            level: 3,
                            text: "%1.%2.%3.%4",
                            alignment: AlignmentType.START,
                            format: "decimal"
                        }
                    ]
                },
                {
                    reference: "image-numbering",
                    levels : [
                        {
                            level: 0,
                            text: "Figuur %1: ",
                            alignment: AlignmentType.LEFT,
                            format: "decimal",
                            suffix: "space",
                            style : {
                                run: {
                                    italics : true,
                                    size: '8pt'
                                }
                            }
                        }
                    ]
                }]
            },

            sections: [{
                children: [
                    ...fileChildren
                ]
            }]
        });

        // const doc = new Document({
        //     creator: "Clippy",
        //     title: templateDoc.name,
        //     description: "A brief example of using docx",

        //     styles: {

        //     },

        //     sections: [{
        //         children: [
        //             new Paragraph({
        //                 text: templateDoc.name,
        //                 heading: "Heading1",
        //             }),

        //             new Paragraph({}),

        //             new Paragraph({
        //                 text: "1 Dit is een paragraaf",
        //                 heading: "Heading1",
        //             }),

        //             new Paragraph({
        //                 children: [
        //                     new TextRun({
        //                         text: "Dit is wat paragraaf tekst om te testen hoe dit werkt.",
        //                     })
        //                 ]
        //             }),

        //             new Paragraph({
        //                 children: []
        //             }),

        //             new Paragraph({
        //                 text: "1.1 Paragraaf met AI kat",
        //                 heading: "Heading2",
        //                 children: [
                            
        //                 ],
        //             }),

        //             new Paragraph({
        //                 text: "Hier onder heb je een coole foto van een kat die echt niet door AI is gemaakt"
        //             }),

        //             new Paragraph({
        //                 children: [
        //                     new TextRun({
        //                         break: 1
        //                     }),
        //                     new ImageRun({
        //                         data: buffer,
        //                         type: "jpg",
        //                         transformation: {
        //                             width: 200,
        //                             height: 200,
        //                         },
        //                     }),
        //                     new TextRun({
        //                         text: "Foto van niet-AI kat",
        //                         italics: true,
        //                         break: 1
        //                     }),
        //                     new TextRun({
        //                         break: 1
        //                     }),
        //                 ]
        //             }),

        //             new Paragraph({
        //                 children: [
        //                     new TextRun({
        //                         text: "Echt heel gaaf hoor.",
        //                         bold: true
        //                     })
        //                 ]
        //             }),
        //         ]
        //     }]
        // }); 

        let folderName: string = __dirname + "/generated";

        if (!fs.existsSync(folderName)) 
        {
            fs.mkdirSync(folderName);
        }

        // const base64StrDoc = await Packer.toBase64String(doc);
        // let docBuffer = Buffer.from(base64StrDoc, 'base64');
        // fs.writeFileSync(folderName + "/My Document.docx", docBuffer);

        Packer.toBuffer(doc).then((buffer) => {
            fs.writeFileSync(folderName + "/My Document.docx", buffer);
        });
    }

    async handleDocModule(docModule: TTemplateDocModule, templateDoc: TTemplateDoc, fileChildren : FileChild[])
    {
        let generatorModule : GeneratorModule | undefined = this.getGeneratorModule(docModule, templateDoc);

        if (generatorModule == undefined)
        {
            return;
        }

        Logger.debug(generatorModule);

        try
        {
            let fileChildrenModule : FileChild[] = await generatorModule.getFileChildren();

            for (let val of fileChildrenModule) 
            {
                fileChildren.push(val);
            }
        }
        catch(e)
        {
            Logger.error(e.message);
        }

        for (let child of docModule.children)
        {
            this.handleDocModule(child, templateDoc, fileChildren);
        }
    }

    getGeneratorModule(templateDocModule: TTemplateDocModule, templateDoc: TTemplateDoc) : GeneratorModule | undefined
    {
        let module : TModule | undefined = undefined;

        this.modules.forEach(element => {
            if (element.id == templateDocModule.idModule)
            {
                module = element;
                return;
            }
        });

        if (module == undefined)
        {
            Logger.warn("Couldn't find Module bound to id: " + templateDocModule.idModule);
            return undefined;
        }

        return this.generatorModuleFactory.createGeneratorModule(templateDocModule, templateDoc, module);
    }
}