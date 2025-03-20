import { TDocplateModule } from "../../../../../documentor-core/documentor-core";

export interface IDocModuleComponent
{
    isUnsavedChanges: boolean;
    docModule: TDocplateModule | undefined;

    undoChanges(): void
    saveChanges(): void
}