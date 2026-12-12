export interface IBlowDetectorOptions {
    readonly threshold: number;
    readonly sustainMs: number;
/** Softer loudness that still counts as an attempt (a weak puff). */ 
readonly puffThreshold: number;
/** A puff must last at least this long to count, in ms (ignores clicks). */ 
readonly minPuffMs: number;
/** On this attempt the candle goes out no matter how hard the user blew. */ 
readonly maxAttempts: number;
}
