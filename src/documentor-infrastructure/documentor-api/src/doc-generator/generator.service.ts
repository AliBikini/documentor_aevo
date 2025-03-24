import { Document, Packer, Paragraph, ImageRun, HorizontalPositionRelativeFrom, HorizontalPositionAlign, VerticalPositionRelativeFrom, VerticalPositionAlign, TextRun, UnderlineType, AlignmentType, HeadingLevel, Spacing, FileChild, LevelFormat, TableOfContents } from "docx";
import * as fs from "fs";
import axios from 'axios';
import { DocplateModule, TModule, TDocplate, TDocplateModule } from "../../../../documentor-core/documentor-core";
import { GeneratorModule } from "./generator-modules/generator.module";
import { GeneratorModuleFactory } from "./generator-module-factory";
import { GeneratorModuleParagraph } from "./generator-modules/generator.module.paragraph";
import { Inject, Logger } from "@nestjs/common";
import { IModuleService } from "src/module-data/imodule.service";
import { TDocModuleHierarchy } from "./doc.module.hierarchy";

export class GeneratorService
{
    generatorModuleFactory: GeneratorModuleFactory;
    private modules: TModule[] = [];

    constructor(@Inject('IModuleService')private moduleService: IModuleService)
    {
        this.generatorModuleFactory = new GeneratorModuleFactory();
    }

    public async createDoc(docplate : TDocplate) : Promise<Buffer>
    {
        this.modules = await this.moduleService.getAll();
        let fileChildren : FileChild[] = [];

        this.sortDocModules(docplate.docplateData.docplateModules);
        const docModulesHierarchy: TDocModuleHierarchy[] = this.createDocModuleHierarchy(docplate.docplateData.docplateModules);
        await this.generateDocModulesHierarchy(docModulesHierarchy, docplate, fileChildren);

        Logger.log('hier');
        Logger.log(docModulesHierarchy);
        
        // for (let val of docplate.docplateData.docplateModules) 
        // {
        //     await this.handleDocModule(val, docplate, fileChildren);
        // }

        const doc = new Document({
            creator: "Generator",
            title: "Default Title",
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

        await Packer.toBuffer(doc).then((buffer) => {
            fs.writeFileSync(folderName + "/My Document.docx", buffer);
        });

        const buffer: Buffer = await Packer.toBuffer(doc);
        return buffer;
    }


    private sortDocModules(docModules: TDocplateModule[])
    {
      let isSorted = false;
  
      while (!isSorted)
      {
        isSorted = true;
  
        for (let i = 0; i < docModules.length; i++) {
          if (i + 1 >= docModules.length)
          {
            break;
          }
    
          if (docModules[i + 1].position < docModules[i].position)
          {
            const docModuleTemp = docModules[i];
            docModules[i] = docModules[i + 1];
            docModules[i + 1] = docModuleTemp;
            isSorted = false;
          }
        }
      }
    }

    private createDocModuleHierarchy(docModules: TDocplateModule[]) : TDocModuleHierarchy[]
    {
        const docModulesHierarchyBase: TDocModuleHierarchy[] = [];

        for (let index = 0; index < docModules.length; index++) {
            const element = docModules[index];
            
            if (element.uidParent == undefined)
            {
                docModulesHierarchyBase.push({ docModule: element, children: [] });
            }
        }        

        Logger.debug('base:');
        Logger.debug(docModulesHierarchyBase);

        for (let index = 0; index < docModulesHierarchyBase.length; index++) {
            const element = docModulesHierarchyBase[index];
            this.fillChildrenHierarchy(element, docModules);
        }

        return docModulesHierarchyBase;
    }

    private fillChildrenHierarchy(docModuleHierarchy: TDocModuleHierarchy, docModules: TDocplateModule[])
    {
        for (let index = 0; index < docModules.length; index++) 
        {
            const element = docModules[index];
            
            if (element.uidParent == docModuleHierarchy.docModule.uid)
            {
                const docModuleHierarchyNew: TDocModuleHierarchy = { docModule: element, children: [] };
                docModuleHierarchy.children.push(docModuleHierarchyNew);
                this.fillChildrenHierarchy(docModuleHierarchyNew, docModules);
            }
        }
    }

    private async generateDocModulesHierarchy(docModulesHierarchy: TDocModuleHierarchy[], docplate: TDocplate, fileChildren: FileChild[])
    {
        for (let index = 0; index < docModulesHierarchy.length; index++) 
        {
            const element = docModulesHierarchy[index];
            await this.handleDocModule(element.docModule, docplate, fileChildren);
            await this.generateDocModulesHierarchy(element.children, docplate, fileChildren);
        }
    }
    
    async handleDocModule(docModule: TDocplateModule, docplate: TDocplate, fileChildren : FileChild[])
    {
        let generatorModule : GeneratorModule | undefined = this.getGeneratorModule(docModule, docplate);

        if (generatorModule == undefined)
        {
            return;
        }

        Logger.debug('generatorModule: ');
        Logger.debug(typeof(generatorModule));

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
    }

    getGeneratorModule(docplateModule: TDocplateModule, docplate: TDocplate) : GeneratorModule | undefined
    {
        let module : TModule | undefined = undefined;

        this.modules.forEach(element => {
            if (element.id == docplateModule.idModule)
            {
                module = element;
                return;
            }
        });

        if (module == undefined)
        {
            Logger.warn("Couldn't find Module bound to id: " + docplateModule.idModule);
            return undefined;
        }

        return this.generatorModuleFactory.createGeneratorModule(docplateModule, docplate, module);
    }
}