/** How a paragraph of the love letter is styled. */
export type LetterParagraphStyle = 'greeting' | 'body' | 'closing' | 'signature';

export interface ILetterParagraph {
    readonly text: string;
    readonly style: LetterParagraphStyle;
}
