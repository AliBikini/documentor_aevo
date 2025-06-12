import { TDocplateGenerate } from '../../../../documentor-core/documentor-core';
import { GeneratorModuleFactory } from './generator-module-factory';
import { Inject, Injectable, Logger, Scope } from '@nestjs/common';
import { GeneratorJob } from './generator.job';
import { GeneratorJobService } from './generator.job.service';

@Injectable({ scope: Scope.DEFAULT })
export class GeneratorService {
  private jobCurrent: GeneratorJob | undefined;

  constructor(
    @Inject()
    private generatorModuleFactoryService: GeneratorModuleFactory,
    @Inject() private generatorJobService: GeneratorJobService,
  ) {}

  public async createDoc(docplateGenerate: TDocplateGenerate): Promise<Buffer> {
    const job: GeneratorJob = await this.createJob(docplateGenerate);

    const result = await job.generateDocument();

    this.jobCurrent = undefined;
    this.generatorJobService.jobCurrent = this.jobCurrent;

    return result;
  }

  public async createJob(
    docplateGenerate: TDocplateGenerate,
  ): Promise<GeneratorJob> {
    const job: GeneratorJob = new GeneratorJob(
      this.generatorModuleFactoryService,
    );

    this.jobCurrent = job;
    this.generatorJobService.jobCurrent = this.jobCurrent;

    await job.prepareJob(docplateGenerate);

    return job;
  }
}
