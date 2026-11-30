import { assert, describe, it } from '@effect/vitest'

import { tokenize } from './code-block.ts'

const typesOf = (tokens: ReturnType<typeof tokenize>) =>
  tokens.flatMap((token) => (typeof token === 'string' ? [] : [token.type]))

describe('tokenize', () => {
  it('finds TypeScript keywords, strings and comments', () => {
    const types = typesOf(tokenize("// greet\nconst name: string = 'Ada'", 'typescript'))
    assert.include(types, 'comment')
    assert.include(types, 'keyword')
    assert.include(types, 'string')
  })

  it('keeps the source text, whatever it tokenizes to', () => {
    const source = 'export const answer = 42 // the answer\n'
    const text = (tokens: ReturnType<typeof tokenize>): string =>
      tokens
        .map((token) =>
          typeof token === 'string'
            ? token
            : typeof token.content === 'string'
              ? token.content
              : text([token.content].flat())
        )
        .join('')
    assert.strictEqual(text(tokenize(source, 'typescript')), source)
  })
})
