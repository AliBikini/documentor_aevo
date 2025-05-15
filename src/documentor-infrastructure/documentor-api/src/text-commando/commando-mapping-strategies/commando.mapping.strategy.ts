import { GeneratorJob } from "src/doc-generator/generator.job";
import { TDocplate } from "../../../../../documentor-core/documentor-core";
import { TCommandoMapping } from "../text.commando.service";
import { GeneratorService } from "src/doc-generator/generator.service";
import { TextCommandoFunctions } from "../text.commando.functions";

export abstract class CommandoMappingStrategy
{
    protected functions: TextCommandoFunctions;
    protected generatorService: GeneratorService;

    constructor(generatorService: GeneratorService)
    {
        this.functions = new TextCommandoFunctions();
        this.generatorService = generatorService;
    }

    public abstract createMappings() : Promise<TCommandoMapping[]>
}