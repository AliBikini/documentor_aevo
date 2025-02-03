import { Module as ModuleNestjs } from "@nestjs/common";
import { Template, Module, TemplateModule, Requirement } from "aevo-documentor-core/documentor-core";
import { IRequirementService } from "./irequirement.service";
import { DtoRequirementCreate, DtoRequirementUpdate, DtoRequirementDelete } from "aevo-documentor-core/documentor-core";

export class RequirementServiceMemory implements IRequirementService
{
    private requirements: Requirement[];

    constructor()
    {
        this.requirements = [
            new Requirement("0", "0", "eis1", "Coole titel1", "Coole description van deze eis."),
            new Requirement("1", "0", "eis2", "Coole titel2", "Coole description van deze eis."),
            new Requirement("2", "0", "eis3", "Coole titel3", "Coole description van deze eis.", "1"),
            new Requirement("3", "0", "eis4", "Coole titel4", "Coole description van deze eis.", "1"),
            new Requirement("4", "0", "eis5", "Coole titel5", "Coole description van deze eis.", "3"),
            new Requirement("5", "0", "eis6", "Coole titel6", "Coole description van deze eis."),
        ];
    }

    async getAllFromProject(idProject: string): Promise<Requirement[]> {
        let requirementsProject: Requirement[] = [];

        this.requirements.forEach(element => {
            if (element.idProject == idProject)
            {
                requirementsProject.push(element);
            }
        });

        return requirementsProject;
    }

    async create(requirement: DtoRequirementCreate): Promise<Requirement | undefined> {
        let requirementNew : Requirement = new Requirement(this.getRandomId(), requirement.idProject, requirement.code, requirement.title, requirement.description, requirement.idParent);
        this.requirements.push(requirementNew);
        return requirementNew;
    }

    private getRandomId(): string
    {
        let rnd: Number = Math.random();
        return rnd.toString();
    }

    async getAll(): Promise<Requirement[]> {
        return this.requirements;
    }

    async get(id: string): Promise<Requirement | undefined> {
        let requirementResult: Requirement | undefined = undefined;

        this.requirements.forEach(element => {
            if (element.id == id)
            {
                requirementResult = element;
                return;
            }
        });

        return requirementResult;
    }

    async update(requirement: DtoRequirementUpdate): Promise<Requirement | undefined> {
        let requirementFound : Requirement = await this.get(requirement.id);
        return requirementFound;
    }

    async delete(requirement: DtoRequirementDelete): Promise<boolean> {
        let requirementFound : Requirement = await this.get(requirement.id);
        
        if (!requirementFound)
        {
            return false;
        }

        let requirementsNew: Requirement[] = [];

        this.requirements.forEach(element => {
            if (element.id != requirement.id)
            {
                requirementsNew.push(element);
            }
        });

        this.requirements = requirementsNew;
    }
}