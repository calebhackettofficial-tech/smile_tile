/**
 * Title capitals (owner 2026-12-29): titles, menu items, links and buttons capitalize every word except small ones,
 * e.g. "Tile Showers, Built Layer by Layer in Lane County". Components apply it when they render, so copy from
 * content/, Sanity and the posting page all come out the same way and can be typed in any case.
 *
 * The first and last word, a word after . : ? ! and the end of a hyphenated word ("Walk-In") always get a capital. Capitals already typed are never removed,
 * and web addresses, emails and words that start with a number are left alone.
 */

const SMALL_WORDS = new Set([
  'a', 'an', 'the', 'and', 'but', 'or', 'nor', 'as', 'at', 'by', 'for', 'from', 'in', 'into', 'of', 'on', 'onto',
  'per', 'to', 'via', 'vs', 'with',
])

const WORD = /[\p{L}\p{N}]+(?:['’][\p{L}]+)*/gu

const capital = (word: string): string => word.charAt(0).toUpperCase() + word.slice(1)

/** Title-cases text split over several parts (coloured words, line breaks) as the one title it is. */
export function titleCaseParts(parts: readonly string[]): string[] {
  const whole = parts.join('')
  const words = [...whole.matchAll(WORD)]
  let result = whole
  words.forEach((match, i) => {
    const word = match[0]
    const start = match.index
    const before = whole.slice(0, start)
    const token = (/\S*$/.exec(before)?.[0] ?? '') + (/^\S*/.exec(whole.slice(start))?.[0] ?? '')
    if (/@|\w\.\w|\//.test(token)) return
    const opens = i === 0 || /[.:?!]["'”’)]*\s+$/.test(before)
    const endsHyphenated = before.endsWith('-') && whole.charAt(start + word.length) !== '-'
    const small = SMALL_WORDS.has(word) && !opens && !endsHyphenated && i !== words.length - 1
    if (small) return
    result = result.slice(0, start) + capital(word) + result.slice(start + word.length)
  })
  let offset = 0
  return parts.map((part) => {
    const out = result.slice(offset, offset + part.length)
    offset += part.length
    return out
  })
}

export function titleCase(text: string): string {
  return titleCaseParts([text])[0] ?? text
}
