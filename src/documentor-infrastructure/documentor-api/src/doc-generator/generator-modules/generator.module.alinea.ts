import { FileChild, IRunOptions, Paragraph, TextRun } from "docx";
import { GeneratorModule } from "./generator.module";
import { DocplateModule, TDocplate, TDocplateModule } from "../../../../../documentor-core/documentor-core";
import { HtmlToGeneratorModuleService } from "../html.to.generator.module.service";
import { Inject, Logger } from "@nestjs/common";
import { TextInjectionService } from "../text-injection/text.injection.service";

export class GeneratorModuleAlinea extends GeneratorModule
{
    constructor(docplateModule: TDocplateModule, docplate: TDocplate, private textInjectionService: TextInjectionService)
    {
        super(docplateModule, docplate)
    }

    override async createFileChildren(): Promise<FileChild[]>
    {
        const docModule: DocplateModule = new DocplateModule(this.docplateModule);

        let text : string = docModule.getValue<string>("text");
        text = await this.textInjectionService.handleInjections(text, this.docplate);
        
        const htmlToGeneratorModuleService = new HtmlToGeneratorModuleService();
        let textRuns : TextRun[] = htmlToGeneratorModuleService.getTextRunsFromHTML(text);

        let paragraph : Paragraph = new Paragraph({children: [
            ...textRuns,
            new TextRun({
                break: 1
            })
        ]});
        return [paragraph];
    }
}