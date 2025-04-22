import { TexTInjectionFunctions as TextInjectionFunctions } from "./text.injection.functions";
import { TFunctionMapping, TTextInjectionState } from "./text.injection.service";

export abstract class FunctionMappingStrategy
{
    protected functions: TextInjectionFunctions;

    constructor()
    {
        this.functions = new TextInjectionFunctions();
    }

    public abstract createMappings(functionMappings: TFunctionMapping[], state: TTextInjectionState) : Promise<void>
}