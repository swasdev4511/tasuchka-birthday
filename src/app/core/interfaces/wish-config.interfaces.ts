export interface IWishConfig {
    readonly recipientName: string;
    /** The recipient's name in Cyrillic, for Russian copy. */
    readonly senderName: string;
    readonly words : readonly string[];
    readonly message: string;
    /** Sign-off shown under the message on the final screen. */
    readonly signature: string;
}
