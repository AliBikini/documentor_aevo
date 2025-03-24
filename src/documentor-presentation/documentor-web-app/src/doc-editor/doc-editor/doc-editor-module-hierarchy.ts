import { DocplateModuleEditor } from "../docplate.module.editor"

export type TDocModuleEditorHierarchy = 
{
    docModuleEditor: DocplateModuleEditor;
    children: TDocModuleEditorHierarchy[];
}