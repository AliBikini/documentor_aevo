import { Project, Requirement } from "../../../../documentor-core/documentor-core";
import { IRequirementService } from "./irequirement.service";
import { DtoRequirementCreate, DtoRequirementUpdate, DtoRequirementDelete } from "../../../../documentor-core/documentor-core";

export class RequirementServiceMemory implements IRequirementService
{
    private requirements: Requirement[];

    constructor()
    {
        let project = new Project("0", 'testproj', 'employer', []);

        this.requirements = [
            new Requirement("0", project, "eis1", "Coole titel1", "Coole description van deze eis."),
            new Requirement("1", project, "eis2", "Coole titel2", "Coole description van deze eis."),
            new Requirement("2", project, "eis3", "Coole titel3", "Coole description van deze eis."),
            new Requirement("3", project, "eis4", "Coole titel4", "Coole description van deze eis."),
            new Requirement("4", project, "eis5", "Coole titel5", "Coole description van deze eis."),
            new Requirement("5", project, "eis6", "Coole titel6", "Coole description van deze eis."),
        ];

        this.requirements[2].requirementParent = this.requirements[1];
        this.requirements[3].requirementParent = this.requirements[1];
        this.requirements[4].requirementParent = this.requirements[3];
    }

    async getAllFromProject(idProject: string): Promise<Requirement[]> {
        let requirementsProject: Requirement[] = [];

        this.requirements.forEach(element => {
            if (element.project.id == idProject)
            {
                requirementsProject.push(element);
            }
        });

        return requirementsProject;
    }

    async create(requirement: DtoRequirementCreate): Promise<Requirement | undefined> {
        let requirementNew : Requirement = new Requirement(this.getRandomId(), requirement.project, requirement.code, requirement.title, requirement.description, requirement.requirementParent);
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