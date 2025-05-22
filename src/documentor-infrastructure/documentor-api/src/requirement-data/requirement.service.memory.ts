import { TProject, TRequirement } from "../../../../documentor-core/documentor-core";
import { IRequirementService } from "./irequirement.service";
import { TRequirementCreate, TRequirementUpdate } from "../../../../documentor-core/documentor-core";
import { randomUUID } from "node:crypto";

export class RequirementServiceMemory implements IRequirementService
{
    private requirements: TRequirement[];

    constructor()
    {
        let project: TProject = { id: '0', employer: 'Employer', name: 'Project1'};
        let project2: TProject = { id: '1', employer: 'Employer', name: 'Project2'};

        this.requirements = [
            {
                id: "0",
                project: project,
                code: 'eis1',
                title: 'Coole titel1',
                description: 'Coole description van eis',
                requirementParent: undefined
            },
            {
                id: "1",
                project: project,
                code: 'eis2',
                title: 'Coole titel2',
                description: 'Coole description van eis',
                requirementParent: undefined
            },
            {
                id: "2",
                project: project,
                code: 'eis3',
                title: 'Coole titel3',
                description: 'Coole description van eis',
                requirementParent: undefined
            },
            {
                id: "3",
                project: project,
                code: 'eis4',
                title: 'Coole titel4',
                description: 'Coole description van eis',
                requirementParent: undefined
            },
            {
                id: "4",
                project: project,
                code: 'eis5',
                title: 'Coole titel5',
                description: 'Coole description van eis',
                requirementParent: undefined
            },
            {
                id: "5",
                project: project,
                code: 'eis6',
                title: 'Coole titel6',
                description: 'Coole description van eis',
                requirementParent: undefined
            },
            {
                id: "6",
                project: project2,
                code: 'eis7',
                title: 'Coole titel7',
                description: 'Coole description van eis',
                requirementParent: undefined
            },
            {
                id: "7",
                project: project2,
                code: 'eis8',
                title: 'Coole titel8',
                description: 'Coole description van eis',
                requirementParent: undefined
            },
            {
                id: "8",
                project: project2,
                code: 'eis9',
                title: 'Coole titel9',
                description: 'Coole description van eis',
                requirementParent: undefined
            },
        ];

        this.requirements[2].requirementParent = this.requirements[1];
        this.requirements[3].requirementParent = this.requirements[1];
        this.requirements[4].requirementParent = this.requirements[3];
        this.requirements[8].requirementParent = this.requirements[7];
    }

    async getAllFromProject(idProject: string): Promise<TRequirement[]> {
        let requirementsProject: TRequirement[] = [];

        this.requirements.forEach(element => {
            if (element.project.id == idProject)
            {
                requirementsProject.push(element);
            }
        });

        return requirementsProject;
    }

    async create(requirement: TRequirementCreate): Promise<TRequirement | undefined> {
        let requirementNew : TRequirement = { id: randomUUID(), ...requirement};
        this.requirements.push(requirementNew);
        return requirementNew;
    }

    async getAll(): Promise<TRequirement[]> {
        return this.requirements;
    }

    async get(id: string): Promise<TRequirement | undefined> {
        let requirementResult: TRequirement | undefined = undefined;

        this.requirements.forEach(element => {
            if (element.id == id)
            {
                requirementResult = element;
                return;
            }
        });

        return requirementResult;
    }

    async update(requirementUpdate: TRequirementUpdate): Promise<TRequirement | undefined> 
    {
        let requirementFound: TRequirement | undefined = await this.get(requirementUpdate.id);

        if (!requirementFound)
        {
            return undefined;
        }

        requirementFound.code = requirementUpdate.code;
        requirementFound.title = requirementUpdate.title;
        requirementFound.description = requirementUpdate.description;
        requirementFound.requirementParent = requirementUpdate.requirementParent;

        return requirementFound;
    }

    async delete(id: string): Promise<boolean> {
        let requirementFound : TRequirement = await this.get(id);
        
        if (!requirementFound)
        {
            return false;
        }

        let requirementsNew: TRequirement[] = [];

        this.requirements.forEach(element => {
            if (element.id != id)
            {
                requirementsNew.push(element);
            }
        });

        this.requirements = requirementsNew;
    }
}