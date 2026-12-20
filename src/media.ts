export const media = (name: string) => `${import.meta.env.BASE_URL}media/${name}`;
/** Portrait screens get their own framing. The same query is in index.html and index.css. */
export const PHONE = "(max-aspect-ratio: 5/4)";
