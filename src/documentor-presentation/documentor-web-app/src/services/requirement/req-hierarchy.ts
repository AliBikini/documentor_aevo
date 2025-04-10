import { TRequirement } from "../../../../../documentor-core/documentor-core"

export type TRequirementHierarchy =
{
    req: TRequirement;
    reqsChildren: TRequirementHierarchy[];
}