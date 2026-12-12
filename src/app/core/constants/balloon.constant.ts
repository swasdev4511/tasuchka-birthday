import { BalloonColor } from '../enums/balloon-color.enum';
import { BalloonCorner } from '../enums/balloon-corner.enum';
import { IBalloonLayout } from '../interfaces/balloon.interfaces';

export const BALLOON_LAYOUT : readonly IBalloonLayout[] = [
    { color : BalloonColor.Rose, corner : BalloonCorner.TopLeft },
    { color : BalloonColor.Sky, corner : BalloonCorner.TopRight },
    { color : BalloonColor.Sun, corner : BalloonCorner.BottomLeft },
    { color : BalloonColor.Mint, corner : BalloonCorner.BottomRight }
]

export const BURST_SHARDS = 8;