import { TInjectionMapping, TInjectorState, InjectorFunctions } from "../injector.service";

export abstract class InjectionMappingStrategy
{
    protected functions: InjectorFunctions;

    constructor()
    {
        this.functions = new InjectorFunctions();
    }

    public abstract createMappings(injectionMappings: TInjectionMapping[], state: TInjectorState) : Promise<void>
}