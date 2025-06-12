import {
  Bookmark,
  FileChild,
  IRunOptions,
  Paragraph,
  ParagraphChild,
  TextRun,
} from 'docx';
import { GeneratorModule } from './generator.module';
import {
  DocplateModule,
  TDocplate,
  TDocplateData,
  TDocplateGenerate,
  TDocplateModule,
} from '../../../../../documentor-core/documentor-core';
import { TextPreparerService } from '../text-preparer/text.preparer.service';
import { TextCommandoService } from 'src/text-commando/text.commando.service';
import { Logger } from '@nestjs/common';
import { TTextSlice } from '../text.slice';

export class GeneratorModuleAlinea extends GeneratorModule {
  private textSlices: TTextSlice[];

  constructor(
    docplateModule: TDocplateModule,
    docplateGenerate: TDocplateGenerate,
    textCommandoService: TextCommandoService,
    private textPreparerService: TextPreparerService,
  ) {
    super(docplateModule, docplateGenerate, textCommandoService);
  }

  public getOrderInitialize(): number {
    return 0;
  }

  public getOrderGenerate(): number {
    return 0;
  }

  public async initialize(): Promise<void> {
    const docModule: DocplateModule = new DocplateModule(this.docplateModule);
    const text: string = docModule.getValue<string>('text');
    Logger.debug('textFromModule:');
    Logger.debug(text);
    this.textSlices = await this.textPreparerService.sliceText(text, true);

    for (let index = 0; index < this.textSlices.length; index++) {
      await this.createCommandosInModule(this.textSlices[index].text);
    }

    this.textSlices = await this.textPreparerService.prepareTextSlices(
      this.textSlices,
    );
  }

  public async generate(): Promise<FileChild[]> {
    Logger.debug('gen alinea');
    const childs: ParagraphChild[] =
      await this.textPreparerService.textSlicesToParagraphChilds(
        this.textSlices,
      );
    Logger.debug('gen alinea done');

    let paragraph: Paragraph = new Paragraph({
      children: [
        ...childs,
        new TextRun({
          break: 1,
        }),
      ],
    });

    this.generated = [paragraph];
    return this.generated;
  }
}
