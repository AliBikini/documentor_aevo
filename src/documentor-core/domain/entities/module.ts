export class Module
{
    _id : string = "";
    name : string = "defaultName";
    description : string = "defaultDescription";

    constructor(_id: string, name: string, description: string)
    {
        this._id = _id;
        this.name = name;
        this.description = description;
    }
}