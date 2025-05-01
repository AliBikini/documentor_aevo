import { FileChild, IRunOptions, Paragraph, TextRun } from "docx";
import { GeneratorModule } from "./generator.module";
import { DocplateModule, TDocplate, TDocplateModule } from "../../../../../documentor-core/documentor-core";
import { HtmlToGeneratorModuleService } from "../html.to.generator.module.service";
import { Inject, Logger } from "@nestjs/common";
import { InjectorService } from "src/injector/injector.service";

export class GeneratorModuleAlinea extends GeneratorModule
{
    constructor(docplateModule: TDocplateModule, docplate: TDocplate, private htmlToGeneratorModuleService: HtmlToGeneratorModuleService, private injectorService: InjectorService)
    {
        super(docplateModule, docplate);
    }

    override async createFileChildren(): Promise<FileChild[]>
    {
        const docModule: DocplateModule = new DocplateModule(this.docplateModule);

        let text : string = docModule.getValue<string>("text");
        text = await this.injectorService.processText(text, this.docplate);
        
        let textRuns : TextRun[] = await this.htmlToGeneratorModuleService.getTextRunsFromHTML(text, this.docplate);

        let paragraph : Paragraph = new Paragraph({children: [
            ...textRuns,
            new TextRun({
                break: 1
            })
        ]});
        return [paragraph];
    }
}