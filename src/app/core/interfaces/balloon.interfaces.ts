import { BalloonColor, BalloonCorner, BalloonState } from "../enums";

export interface IBalloon {
    readonly id: number;
    readonly color: BalloonColor;
    readonly corner: BalloonCorner;
    readonly state: BalloonState;
    readonly word: string | null;
}

export interface IBalloonLayout {
    readonly color: BalloonColor;
    readonly corner: BalloonCorner;
}
