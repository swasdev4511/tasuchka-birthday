import { BalloonColor, BalloonCorner, BalloonState } from "../enums";
import { IBalloon } from "../interfaces/balloon.interfaces";

export class BalloonModel implements IBalloon {
    constructor(
        readonly id: number,
        readonly color: BalloonColor,
        readonly corner: BalloonCorner,
        readonly state: BalloonState = BalloonState.Floating,
        readonly word: string | null = null
    ) {

    }

    get isPopped(): boolean {
        return this.state === BalloonState.Popped;
    }

    pop(word: string): BalloonModel {
        return new BalloonModel(this.id, this.color, this.corner, BalloonState.Popped, word);
    }
}
