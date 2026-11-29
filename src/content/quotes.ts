/**
 * Short quotes from teammates, professors or clients about your TECH work.
 * Only add real quotes from real people (ask them first!).
 * The quotes wall stays hidden until this list has at least one entry.
 */
export type Quote = { text: string; name: string; role?: string; link?: string };

export const quotes: Quote[] = [];
