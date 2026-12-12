export interface IMemoryPhoto {
    readonly src: string;
    readonly alt: string;
    /** Resting angle of the frame on the wire, in degrees. */
    readonly tilt: number;
}

/** Photos hung on the wire, in order. Files live in `public/photos`. */
export const MEMORY_PHOTOS: readonly IMemoryPhoto[] = [
    { src: 'photos/memory-1.jpg', alt: 'A mirror selfie with a teddy bear and red roses', tilt: -3 },
    { src: 'photos/memory-2.jpg', alt: 'A smiling selfie in a white fluffy cardigan', tilt: 2.5 },
    { src: 'photos/memory-3.jpg', alt: 'A selfie in a pink shirt in front of an old gate', tilt: -2 },
    { src: 'photos/memory-4.jpg', alt: 'Standing in a park with a flag in the background', tilt: 3 },
    { src: 'photos/memory-5.jpg', alt: 'Posing in a green cardigan at sunset in front of a castle', tilt: -2.5 },
    { src: 'photos/memory-6.jpg', alt: 'A mirror selfie in a pink dress holding pink roses', tilt: 2 },
    { src: 'photos/memory-7.jpg', alt: 'Walking through a grand hall in a pink top and jeans', tilt: -3 },
];

/** How many photos hang on each wire, for wide and narrow screens. */
export const MEMORY_ROWS_WIDE: readonly number[] = [4, 3];
export const MEMORY_ROWS_NARROW: readonly number[] = [3, 2, 2];
