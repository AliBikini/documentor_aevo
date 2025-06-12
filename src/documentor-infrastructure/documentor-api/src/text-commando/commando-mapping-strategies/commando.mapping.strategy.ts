import { GeneratorJob } from '../../doc-generator/generator.job';
import { TDocplate } from '../../../../../documentor-core/documentor-core';
import { GeneratorService } from '../../doc-generator/generator.service';
import { TextCommandoFunctions } from '../text.commando.functions';
import { GeneratorJobService } from '../../doc-generator/generator.job.service';
import { TCommandoMapping } from '../commando';

export abstract class CommandoMappingStrategy {
  protected functions: TextCommandoFunctions;
  protected generatorJobService: GeneratorJobService;

  constructor(generatorJobService: GeneratorJobService) {
    this.functions = new TextCommandoFunctions();
    this.generatorJobService = generatorJobService;
  }

  public abstract createMappings(): Promise<TCommandoMapping[]>;
}
