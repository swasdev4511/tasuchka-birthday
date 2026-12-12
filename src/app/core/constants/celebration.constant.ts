import { Note } from "../enums";

export const CONFETTI_COLORS: readonly string[] = ['#ff4d79', '#ff8fab', '#ffc2d1', '#f6c177', '#ffffff', '#e879f9'];
export const CONFETTI_COUNT = 120;
export const HEADLINE_WORDS = ['Happy', 'Birthday'];
export const MELODY_TEMPO = 150;

type NoteTuple = readonly [Note, number];

const TUNE: readonly NoteTuple[] = [
    [Note.G4, 0.75], [Note.G4, 0.25], [Note.A4, 1], [Note.G4, 1], [Note.C5, 1], [Note.B4, 2],
    [Note.G4, 0.75], [Note.G4, 0.25], [Note.A4, 1], [Note.G4, 1], [Note.D5, 1], [Note.C5, 2],
    [Note.G4, 0.75], [Note.G4, 0.25], [Note.G5, 1], [Note.E5, 1], [Note.C5, 1], [Note.B4, 1], [Note.A4,2],
    [Note.F5, 0.75], [Note.F5, 0.25], [Note.E5, 1], [Note.C5, 1], [Note.D5, 1], [Note.C5, 3]
];
/** The (public-domain) “Happy Birthday” tune. */
export const HAPPY_BIRTHDAY_MELODY = TUNE.map(([note, beats]) => ({ note, beats }));