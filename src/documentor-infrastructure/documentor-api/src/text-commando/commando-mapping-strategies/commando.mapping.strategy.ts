import { TDocplate } from "../../../../../documentor-core/documentor-core";
import { TextCommandoFunctions, TCommandoMapping } from "../text.commando.service";

export abstract class CommandoMappingStrategy
{
    protected functions: TextCommandoFunctions;

    constructor()
    {
        this.functions = new TextCommandoFunctions();
    }

    public abstract createMappings() : Promise<TCommandoMapping[]>
}