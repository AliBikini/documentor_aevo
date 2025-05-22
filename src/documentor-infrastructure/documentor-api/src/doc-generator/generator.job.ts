import { IDocplateService } from "src/docplate-data/idocplate.service";
import { TDocplate, TDocplateModule } from "../../../../documentor-core/documentor-core";
import { GeneratorModuleFactoryService } from "./generator-module-factory";
import { GeneratorModule } from "./generator-modules/generator.module";
import { TDocModuleHierarchy } from "./doc.module.hierarchy";
import { Document, Packer, Paragraph, ImageRun, HorizontalPositionRelativeFrom, HorizontalPositionAlign, VerticalPositionRelativeFrom, VerticalPositionAlign, TextRun, UnderlineType, AlignmentType, HeadingLevel, Spacing, FileChild, LevelFormat, TableOfContents, Footer, PageNumber } from "docx";
import * as fs from "fs";
import { Logger } from "@nestjs/common";
import { TTextSliceBookmark } from "./text-preparer/text.preparer.service";
import { TDocplateData, TDocplateGenerate } from "../../../../documentor-core/domain/entities/docplate";

export class GeneratorJob
{
    private bookmarks: TTextSliceBookmark[];
    private docplateDataToGenerate: TDocplateData;
    private fileChildren: FileChild[];
    private generatorModules: GeneratorModule[];

    constructor(private generatorModuleFactoryService: GeneratorModuleFactoryService)
    {
    }

    public async prepareJob(docplateGenerate: TDocplateGenerate) : Promise<void>
    {
        this.bookmarks = [];
        this.docplateDataToGenerate = docplateGenerate.docplate.docplateData;

        if (docplateGenerate.revision)
        {
            this.docplateDataToGenerate = docplateGenerate.revision.docplateData;
        }

        this.sortDocModules(this.docplateDataToGenerate.docplateModules);

        const docModulesHierarchy: TDocModuleHierarchy[] = this.createDocModuleHierarchy(this.docplateDataToGenerate.docplateModules);
        this.generatorModules = [];

        for (let index = 0; index < docModulesHierarchy.length; index++) 
        {
            const docModuleHierarchy = docModulesHierarchy[index];
            const generatorModulesFromHierarchy: GeneratorModule[] = this.createGeneratorModules(docModuleHierarchy, docplateGenerate);
            this.generatorModules.push(...generatorModulesFromHierarchy);
        }

        await this.initializeGeneratorModules(this.generatorModules);
    }

    public async generateDocument() : Promise<Buffer>
    {
        this.fileChildren = await this.generateFileChildren(this.generatorModules);
        
        const doc = new Document({
            creator: "Generator",
            title: this.docplateDataToGenerate.metaData.title,
            description: "This document was generated",

            styles: {

            },

            features: {
                updateFields: true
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
                properties:
                {
                    page:
                    {
                        pageNumbers: 
                        {
                            formatType: "decimal",
                            start: 1
                        }
                    }

                },
                footers: 
                {
                    default: new Footer({
                        children: 
                        [
                            new Paragraph({
                                alignment: AlignmentType.LEFT,
                                children: [
                                    new TextRun({
                                        children: ['ÆVO'],
                                    })
                                ],
                            }),
                            new Paragraph({
                                alignment: AlignmentType.RIGHT,
                                children: [
                                    new TextRun({
                                        children: [PageNumber.CURRENT, "/", PageNumber.TOTAL_PAGES],
                                    })
                                ],
                            }),
                        ],
                    }),
                },
                children: [
                    ...this.fileChildren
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

    private createGeneratorModules(docModuleHierarchy: TDocModuleHierarchy, docplateGenerate: TDocplateGenerate): GeneratorModule[]
    {
        const generatorModules: GeneratorModule[] = [];
        const generatorModule: GeneratorModule = this.generatorModuleFactoryService.createGeneratorModule(docModuleHierarchy.docModule, docplateGenerate);

        generatorModules.push(generatorModule);

        for (let index = 0; index < docModuleHierarchy.children.length; index++) 
        {
            const element = docModuleHierarchy.children[index];
            const generatorModulesChildren = this.createGeneratorModules(element, docplateGenerate);
            generatorModules.push(...generatorModulesChildren);
        }

        return generatorModules;
    }

    private async initializeGeneratorModules(generatorModules: GeneratorModule[]): Promise<void>
    {
        let sortingOrderSmallest: number = 100;
        let sortingOrderLargest: number = -100;

        for (let index = 0; index < generatorModules.length; index++) 
        {
            const element = generatorModules[index];
            
            if (element.getOrderInitialize() < sortingOrderSmallest)
            {
                sortingOrderSmallest = element.getOrderInitialize();
            }

            if (element.getOrderInitialize() > sortingOrderLargest)
            {
                sortingOrderLargest = element.getOrderInitialize();
            }
        }

        for (let index = sortingOrderSmallest; index < sortingOrderLargest + 1; index++) 
        {
            const sortingOrder = index;
            
            for (let index = 0; index < generatorModules.length; index++) 
            {
                const generatorModule = generatorModules[index];
                
                if (generatorModule.getOrderInitialize() == sortingOrder)
                {
                    await generatorModule.initialize();
                }
            }
        }
    }

    private async generateFileChildren(generatorModules: GeneratorModule[]): Promise<FileChild[]>
    {
        let sortingOrderSmallest: number = 100;
        let sortingOrderLargest: number = -100;

        for (let index = 0; index < generatorModules.length; index++) 
        {
            const element = generatorModules[index];
            
            if (element.getOrderGenerate() < sortingOrderSmallest)
            {
                sortingOrderSmallest = element.getOrderGenerate();
            }

            if (element.getOrderGenerate() > sortingOrderLargest)
            {
                sortingOrderLargest = element.getOrderGenerate();
            }
        }

        const generatorModulesGenerated: GeneratorModule[] = [];

        for (let index = sortingOrderSmallest; index < sortingOrderLargest + 1; index++) 
        {
            const sortingOrder = index;
            
            for (let index = 0; index < generatorModules.length; index++) 
            {
                const generatorModule = generatorModules[index];
                
                if (generatorModule.getOrderGenerate() == sortingOrder)
                {
                    await generatorModule.generate();
                    generatorModulesGenerated.push(generatorModule);
                }
            }
        }

        const fileChildren: FileChild[] = [];

        for (let index = 0; index < generatorModules.length; index++) 
        {
            const generatorModule = generatorModules[index];

            if (generatorModulesGenerated.indexOf(generatorModule) != -1)
            {
                fileChildren.push(...generatorModule.getGenerated());
            }
        }

        return fileChildren;
    }

    public getGeneratorModules(): GeneratorModule[]
    {
        return this.generatorModules;
    }

    public addBookmark(bookmark: TTextSliceBookmark)
    {
        this.bookmarks.push(bookmark);
    }

    public getAllBookmarks(): TTextSliceBookmark[]
    {
        return this.bookmarks;
    }

    public getBookmark(idBookmark: string): TTextSliceBookmark | undefined
    {
        for (let index = 0; index < this.bookmarks.length; index++) 
        {
            const bookmark = this.bookmarks[index];
            
            if (bookmark.id == idBookmark)
            {
                return bookmark;
            }
        }

        return undefined;
    }
}