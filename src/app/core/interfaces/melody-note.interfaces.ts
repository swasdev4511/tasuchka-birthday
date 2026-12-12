import { Note } from "../enums";

export interface IMelodyNote {
    readonly note: Note;
    readonly beats: number;
}
