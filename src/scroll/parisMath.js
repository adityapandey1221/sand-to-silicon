export const vocabulary = Object.freeze([
  { text: 'What', id: 4827 }, { text: ' is', id: 382 }, { text: ' the', id: 290 },
  { text: ' capital', id: 9029 }, { text: ' of', id: 328 }, { text: ' France', id: 10128 },
  { text: '?', id: 30 }, { text: 'The', id: 976 }, { text: ' Paris', id: 12650 },
  { text: '.', id: 13 }, { text: ' Germany', id: 17237 }, { text: ' Berlin', id: 21230 },
  { text: ' Rome', id: 27388 }, { text: '', id: null, stop: true },
].map(Object.freeze))

export const slots = Object.freeze({
  what: 0, is: 1, the: 2, capital: 3, of: 4, france: 5, question: 6,
  The: 7, paris: 8, period: 9, germany: 10, berlin: 11, rome: 12, stop: 13,
})
const t = slots
export const showPiece = token => token.stop ? 'Stop' : token.text.replace(/^ /, '␠')

export function questionTokens(country = 'France') {
  return [t.what, t.is, t.the, t.capital, t.of, country === 'Germany' ? t.germany : t.france, t.question]
    .map(slot => vocabulary[slot])
}

export const rows = Object.freeze(vocabulary.map((_, slot) => Object.freeze({
  query: [t.is, t.capital, t.of, t.question].includes(slot) ? 1 : 0,
  key: slot === t.capital ? Math.log(2) : [t.france, t.germany].includes(slot) ? Math.log(4) : 0,
  value: Object.freeze([slot === t.capital ? 5 : 0, slot === t.france ? 5 : 0, slot === t.germany ? 5 : 0]),
})))

export function softmax(scores) {
  const piles = scores.map(Math.exp)
  const total = piles.reduce((sum, pile) => sum + pile, 0)
  return { piles, total, chances: piles.map(pile => pile / total) }
}

export function attention(tokens, seat = tokens.length) {
  const prefix = tokens.slice(0, seat)
  const valueRows = prefix.map(token => rows[vocabulary.indexOf(token)])
  const query = valueRows[seat - 1].query
  const scores = valueRows.map(row => query * row.key)
  const { piles, total, chances: weights } = softmax(scores)
  const terms = valueRows.map(({ value }, i) => value.map(coordinate => coordinate * weights[i]))
  const mix = terms.reduce((sum, term) => sum.map((value, i) => value + term[i]), [0, 0, 0])
  return { prefix, seat, query, keys: valueRows.map(row => row.key), values: valueRows.map(row => row.value),
    scores, piles, total, weights, terms, mix }
}

function outputScores(active, [capital, france, germany]) {
  const scores = vocabulary.map(() => 0)
  switch (vocabulary.indexOf(active)) {
    case t.question: scores[t.The] = 4; break
    case t.The: scores[t.capital] = 4; break
    case t.capital: scores[t.of] = 4; break
    case t.of: scores[t.france] = france; scores[t.germany] = germany; break
    case t.france: case t.germany: scores[t.is] = 4; break
    case t.is:
      scores[t.paris] = capital + france
      scores[t.berlin] = capital + germany
      scores[t.rome] = capital
      break
    case t.paris: case t.berlin: case t.rome: scores[t.period] = 4; break
    case t.period: scores[t.stop] = 4; break
  }
  return scores
}

export function decision(prefix) {
  const attended = attention(prefix)
  const scores = outputScores(prefix.at(-1), attended.mix)
  const { piles, total, chances } = softmax(scores)
  const winner = scores.indexOf(Math.max(...scores))
  return { attention: attended, scores, piles, total, chances, winner, token: vocabulary[winner] }
}

export function replay(country = 'France', { random, limit = 8 } = {}) {
  const question = questionTokens(country)
  const prefix = [...question]
  const steps = []
  for (let i = 0; i < limit; i++) {
    const step = decision(prefix)
    let slot = step.winner
    if (random) {
      let sample = random()
      slot = step.chances.findIndex(chance => (sample -= chance) <= 0)
      if (slot < 0) slot = vocabulary.length - 1
    }
    const pick = vocabulary[slot]
    steps.push({ ...step, pick, slot })
    if (pick.stop) break
    prefix.push(pick)
  }
  return { country, question, prefix, steps, reply: prefix.slice(question.length).map(token => token.text).join('') }
}

export const replays = Object.freeze({ France: replay(), Germany: replay('Germany') })
