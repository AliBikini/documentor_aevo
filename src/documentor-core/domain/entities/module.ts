export class Module
{
    _id : string = "";
    name : string = "defaultName";
    description : string = "defaultDescription";
    uid: string;

    constructor(_id: string, name: string, description: string, uid: string)
    {
        this._id = _id;
        this.name = name;
        this.description = description;
        this.uid = uid;
    }
}

export type DtoModuleCreate = {
    name: string;
    description: string;
    uid: string;
}

export type DtoModuleUpdate = {
    idModule: string;
    name: string;
    description: string;
    uid: string;
}

export type DtoModuleDelete = {
    idModule: string;
}