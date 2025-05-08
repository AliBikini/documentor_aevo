import { Bookmark, FileChild, IRunOptions, Paragraph, ParagraphChild, TextRun } from "docx";
import { GeneratorModule } from "./generator.module";
import { DocplateModule, TDocplate, TDocplateModule } from "../../../../../documentor-core/documentor-core";
import { HtmlToGeneratorModuleService } from "../html.to.generator.module.service";
import { Inject, Logger } from "@nestjs/common";
import { InjectorService } from "src/injector/injector.service";

export class GeneratorModuleAlinea extends GeneratorModule
{
    constructor(docplateModule: TDocplateModule, docplate: TDocplate, private htmlToGeneratorModuleService: HtmlToGeneratorModuleService)
    {
        super(docplateModule, docplate);
    }

    override async createFileChildren(): Promise<FileChild[]>
    {
        const docModule: DocplateModule = new DocplateModule(this.docplateModule);

        const text : string = docModule.getValue<string>("text");
        let textRuns : ParagraphChild[] = await this.htmlToGeneratorModuleService.getParagraphChildsFromHTML(text, this.docplate);

        let paragraph : Paragraph = new Paragraph({children: [
            ...textRuns,
            new TextRun({
                break: 1
            })
        ]});

        return [paragraph];
    }
}