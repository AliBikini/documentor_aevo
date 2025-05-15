import { Inject } from "@nestjs/common";
import { GeneratorService } from "./doc-generator/generator.service";

export class BookmarkerService
{
    constructor(@Inject()private generatorService: GeneratorService)
    {
        
    }

    
}