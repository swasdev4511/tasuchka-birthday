import { AppRoute, WishStep } from "../enums";

export interface IFlowStep {
    readonly step: WishStep;
    readonly route: AppRoute;
    readonly label: string;
}
