// TODO: sync types with backend
type ApplicabilityResult = {
    type: "applicability";
    result: {
        applicable: boolean;
        is_waived: boolean;
        explanation: string;
    };
};
export type RequirementsResultItem = {
    comment: string;
    applies: boolean;
    complies: boolean | null;
    recommendation: string | null;
    summary: string;
    code_source: string;
    project_source: string;
    page_number: number | null;
};
export type RequirementsResult = {
    type: "requirements";
    result: Array<RequirementsResultItem>;
};
type ErrorResult = {
    type: "error";
    result: string;
};
export type Result = ApplicabilityResult | RequirementsResult | ErrorResult;
export type Checklist = Record<string, Result>;
