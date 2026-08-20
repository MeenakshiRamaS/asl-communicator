const STOP_WORDS = new Set(['a', 'an', 'the', 'is', 'are', 'am', 'was', 'were', 'to', 'of'])
const TIME_WORDS = new Set(['yesterday', 'today', 'tomorrow', 'now', 'tonight'])
const QUESTION_WORDS = new Set(['what', 'where', 'when', 'who', 'why', 'how'])

export function parseToAslGloss(input) {
  if (!input) {
    return []
  }

  const normalized = input
    .toLowerCase()
    .replace(/[^a-z0-9\s']/g, ' ')
    .split(/\s+/)
    .filter(Boolean)

  const filtered = normalized.filter((word) => !STOP_WORDS.has(word))

  const timeTokens = filtered.filter((word) => TIME_WORDS.has(word))
  const questionTokens = filtered.filter((word) => QUESTION_WORDS.has(word))
  const coreTokens = filtered.filter(
    (word) => !TIME_WORDS.has(word) && !QUESTION_WORDS.has(word),
  )

  return [...timeTokens, ...coreTokens, ...questionTokens].map((word) =>
    word.toUpperCase(),
  )
}
