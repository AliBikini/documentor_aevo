import { TDocplateModule, TModule } from "../../../../../documentor-core/documentor-core";
import { DocplateModuleEditor } from "../docplate.module.editor";

export interface IDocModuleComponent
{
    isUnsavedChanges: boolean;
    docModuleEditor: DocplateModuleEditor | undefined;

    undoChanges(): void
    saveChanges(): void
}