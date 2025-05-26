import {
  Document,
  Packer,
  Paragraph,
  ImageRun,
  HorizontalPositionRelativeFrom,
  HorizontalPositionAlign,
  VerticalPositionRelativeFrom,
  VerticalPositionAlign,
  TextRun,
  UnderlineType,
  AlignmentType,
  HeadingLevel,
  Spacing,
  FileChild,
  LevelFormat,
  TableOfContents,
} from 'docx';
import * as fs from 'fs';
import axios from 'axios';
import {
  DocplateModule,
  TDocplate,
  TDocplateData,
  TDocplateGenerate,
  TDocplateModule,
  TDocplateRevision,
  TDtoModuleUidList,
} from '../../../../documentor-core/documentor-core';
import { GeneratorModule } from './generator-modules/generator.module';
import { GeneratorModuleFactoryService } from './generator-module-factory';
import { GeneratorModuleParagraph } from './generator-modules/generator.module.paragraph';
import { Inject, Injectable, Logger, Scope } from '@nestjs/common';
import { TDocModuleHierarchy } from './doc.module.hierarchy';
import { TextCommandoService } from 'src/text-commando/text.commando.service';
import { GeneratorJob } from './generator.job';

@Injectable({ scope: Scope.DEFAULT })
export class GeneratorService {
  private jobCurrent: GeneratorJob | undefined;

  constructor(
    @Inject()
    private generatorModuleFactoryService: GeneratorModuleFactoryService,
  ) {}

  public async createDoc(docplateGenerate: TDocplateGenerate): Promise<Buffer> {
    const job: GeneratorJob = await this.createJob(docplateGenerate);

    const result = await job.generateDocument();
    this.jobCurrent = undefined;

    return result;
  }

  public async createJob(
    docplateGenerate: TDocplateGenerate,
  ): Promise<GeneratorJob> {
    const job: GeneratorJob = new GeneratorJob(
      this.generatorModuleFactoryService,
    );
    this.jobCurrent = job;
    await job.prepareJob(docplateGenerate);

    return job;
  }

  public getJobCurrent(): GeneratorJob | undefined {
    return this.jobCurrent;
  }
}
