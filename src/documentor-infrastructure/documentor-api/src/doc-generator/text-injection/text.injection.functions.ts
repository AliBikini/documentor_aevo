import { TCommando, TFunctionMapping } from "./text.injection.service";

export class TexTInjectionFunctions
{
    public replaceCommandoWithString(functionMapping: TFunctionMapping, commando: TCommando)
    {
        functionMapping.state.text = functionMapping.state.text.replace(commando.commandoFull, functionMapping.args[0]);
    }
}