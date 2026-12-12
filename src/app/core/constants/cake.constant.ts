import { CakeStage } from "../enums";

export const CAKE_INSTRUCTIONS = {
    [CakeStage.Lit]: 'Make a wish and blow the candles!',
    [CakeStage.Blown]: 'Желание загадано! ✨ Now cut the cake.',
    [CakeStage.Cutting]: 'Cutting the cake...',
    [CakeStage.Cut]: 'Идеальный кусочек! 🍰'
}

/**
 * Tuned to be forgiving: even a gentle puff counts as an attempt, and `maxAttempts`
 * attempts put the candle out. A strong, sustained blow still does it in one go.
 */
export const DEFAULT_BLOW_OPTIONS = {
    /** Loudness (RMS 0..1) of a "proper" blow that puts the candle out at once. */
    threshold: 0.06,
    sustainMs: 250,
    /** Even a very soft puff above this level counts towards an attempt. */
    puffThreshold: 0.015,
    minPuffMs: 50,
    maxAttempts: 3
}

export const CUT_DRAG_DEPTH = 180;
export const CUT_COMPLETE_AT = 0.5;
/** Time the knife takes to finish its stroke before the cake is shown sliced, in ms. */
export const CUT_FINISH_MS = 450;

/** How long the applause after the cake is cut lasts, in seconds. */
export const APPLAUSE_SECONDS = 2;
