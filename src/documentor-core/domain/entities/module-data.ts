export type TModuleData = 
{
    values: TModuleDataValue[];
}

export type TModuleDataValue = 
{
    key: string;
    value: any;
}

export type TModuleTemplateData = 
{
    bindId: string;
    isDeletable: boolean;
    isEditable: boolean;
    isMovable: boolean;
}