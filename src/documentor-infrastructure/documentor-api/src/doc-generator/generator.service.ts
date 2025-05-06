import { Document, Packer, Paragraph, ImageRun, HorizontalPositionRelativeFrom, HorizontalPositionAlign, VerticalPositionRelativeFrom, VerticalPositionAlign, TextRun, UnderlineType, AlignmentType, HeadingLevel, Spacing, FileChild, LevelFormat, TableOfContents } from "docx";
import * as fs from "fs";
import axios from 'axios';
import { DocplateModule, TDocplate, TDocplateModule, TDtoModuleUidList } from "../../../../documentor-core/documentor-core";
import { GeneratorModule } from "./generator-modules/generator.module";
import { GeneratorModuleFactory } from "./generator-module-factory";
import { GeneratorModuleParagraph } from "./generator-modules/generator.module.paragraph";
import { Inject, Logger } from "@nestjs/common";
import { TDocModuleHierarchy } from "./doc.module.hierarchy";
import { InjectorService } from "src/injector/injector.service";
import { HtmlToGeneratorModuleService } from "./html.to.generator.module.service";

export class GeneratorService
{
    generatorModuleFactory: GeneratorModuleFactory;
    private bookmarks: string[];

    constructor(htmlToGeneratorModuleService: HtmlToGeneratorModuleService, @Inject()injectorService: InjectorService)
    {
        Logger.debug("xxxxxxxxxxxxxxtypeof injectorservice: " + typeof(injectorService));
        this.generatorModuleFactory = new GeneratorModuleFactory(htmlToGeneratorModuleService, injectorService);
    }

    public async createDoc(docplate : TDocplate) : Promise<Buffer>
    {
        this.bookmarks = [];
        let fileChildren : FileChild[] = [];

        this.sortDocModules(docplate.docplateData.docplateModules);
        const docModulesHierarchy: TDocModuleHierarchy[] = this.createDocModuleHierarchy(docplate.docplateData.docplateModules);
        Logger.debug('docmodulehierarchy length:' + docModulesHierarchy.length);
        await this.generateDocModulesHierarchy(docModulesHierarchy, docplate, fileChildren);

        const doc = new Document({
            creator: "Generator",
            title: "Default Title",
            description: "This document was generated",

            styles: {

            },

            numbering: {
                config : [{
                    reference: "general-numbering",
                    levels: [
                        {
                            level: 0,
                            text: "%1",
                            alignment: AlignmentType.LEFT,
                            format: "decimal"
                        },
                        {
                            level: 1,
                            text: "%1.%2",
                            alignment: AlignmentType.LEFT,
                            format: "decimal"
                        }
                        ,
                        {
                            level: 2,
                            text: "%1.%2.%3",
                            alignment: AlignmentType.LEFT,
                            format: "decimal"
                        }
                        ,
                        {
                            level: 3,
                            text: "%1.%2.%3.%4",
                            alignment: AlignmentType.LEFT,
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
                },
                {
                    reference: "table-numbering",
                    levels : [
                        {
                            level: 0,
                            text: "Tabel %1: ",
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

        let folderName: string = __dirname + "/generated";

        if (!fs.existsSync(folderName)) 
        {
            fs.mkdirSync(folderName);
        }

        await Packer.toBuffer(doc).then((buffer) => {
            fs.writeFileSync(folderName + "/My Document.docx", buffer);
        });

        const buffer: Buffer = fs.readFileSync(folderName + "/My Document.docx");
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
        return this.generatorModuleFactory.createGeneratorModule(docplateModule, docplate);
    }

    public addBookmark(idBookmark: string)
    {
        this.bookmarks.push(idBookmark);
    }

    public getBookmarks(): string[]
    {
        return this.bookmarks;
    }

    public getValidUidModules(): TDtoModuleUidList
    {
        const result: TDtoModuleUidList = {
            validUids: [
                'paragraph',
                'alinea',
                'image',
                'toc',
                'cover',
                'table',
                'designChoices'
            ]
        }

        return result;
    }
}