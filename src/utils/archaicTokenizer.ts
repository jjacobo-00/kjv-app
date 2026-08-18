import { ArchaicWord } from '../types';

export interface TextToken {
  text: string;
  isArchaic: boolean;
  definition?: ArchaicWord;
}

// Cached pre-compiled multi-word regexes per dictionary reference
let cachedDictRef: Record<string, ArchaicWord> | null = null;
let cachedCompiledPhrases: Array<{ phraseKey: string; regex: RegExp }> = [];

function getCompiledPhrases(dictionary: Record<string, ArchaicWord>): Array<{ phraseKey: string; regex: RegExp }> {
  if (cachedDictRef === dictionary) {
    return cachedCompiledPhrases;
  }
  cachedDictRef = dictionary;
  cachedCompiledPhrases = Object.keys(dictionary)
    .filter((k) => k.includes(' '))
    .sort((a, b) => b.length - a.length)
    .map((phrase) => ({
      phraseKey: phrase.toLowerCase(),
      regex: new RegExp('^(' + phrase.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&') + ')\\b', 'i'),
    }));
  return cachedCompiledPhrases;
}

/**
 * Tokenizes verse text into plain text chunks and interactive archaic word & phrase tokens.
 * Fast multi-word phrase matching + single-word tokenization with zero backtracking lag.
 */
export function tokenizeVerseText(
  verseText: string,
  dictionary: Record<string, ArchaicWord>
): TextToken[] {
  if (!verseText) return [];
  if (!dictionary || Object.keys(dictionary).length === 0) {
    return [{ text: verseText, isArchaic: false }];
  }

  const compiledPhrases = getCompiledPhrases(dictionary);
  const tokens: TextToken[] = [];
  let remaining = verseText;

  while (remaining.length > 0) {
    let matchedMultiWord = false;

    // Check if remaining text starts with any multi-word phrase (case-insensitive)
    for (let i = 0; i < compiledPhrases.length; i++) {
      const item = compiledPhrases[i];
      const match = remaining.match(item.regex);
      if (match) {
        tokens.push({
          text: match[0],
          isArchaic: true,
          definition: dictionary[item.phraseKey],
        });
        remaining = remaining.substring(match[0].length);
        matchedMultiWord = true;
        break;
      }
    }

    if (matchedMultiWord) continue;

    // Otherwise match single word or delimiter
    const singleMatch = remaining.match(/^(\s+|[.,;:?!—()[\]"'“”‘’]+|[a-zA-Z0-9-]+|.)/);
    if (!singleMatch) break;

    const chunk = singleMatch[0];
    const cleanWord = chunk.toLowerCase().replace(/[^a-z-]/g, '');
    const def = dictionary[cleanWord];

    if (def && cleanWord.length >= 2) {
      tokens.push({
        text: chunk,
        isArchaic: true,
        definition: def,
      });
    } else {
      tokens.push({
        text: chunk,
        isArchaic: false,
      });
    }

    remaining = remaining.substring(chunk.length);
  }

  return tokens;
}
