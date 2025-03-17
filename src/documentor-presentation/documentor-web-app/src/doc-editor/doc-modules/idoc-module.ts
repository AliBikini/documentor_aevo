import { TDocplateModule } from "../../../../../documentor-core/documentor-core";

export interface IDocModuleComponent
{
    docModule: TDocplateModule | undefined;

    saveChanges(): void
}