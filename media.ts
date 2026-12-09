// Helpers that map an asset in /public to its optimised variants.
// thumbs/   1000px WebP stills used on the gallery cards
// posters/  first frame of each video, shown before it plays
// previews/ 6 second, muted, 854px loops used on the gallery cards
// The full-size files are only requested when the lightbox opens.

export const assetPath = (src: string) => (src.startsWith('/') ? src : `/${src}`);

const baseName = (src: string) => assetPath(src).slice(1).replace(/\.[^.]+$/, '');

export const thumbFor = (src: string) => `/thumbs/${baseName(src)}.webp`;
export const posterFor = (video: string) => `/posters/${baseName(video)}.jpg`;
export const previewFor = (video: string) => `/previews/${baseName(video)}.mp4`;
