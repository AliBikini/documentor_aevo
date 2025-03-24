import { TDocplateModule } from "../../../../documentor-core/documentor-core";

export type TDocModuleHierarchy = 
{
    docModule: TDocplateModule;
    children: TDocModuleHierarchy[];
}