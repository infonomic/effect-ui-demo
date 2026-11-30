import './code-block.css'

import type { View } from '@effect/ui'
import type { Html } from '@effect/ui/html'

import { buttonClasses } from '@infonomic/uikit/classes/button'
import { copyButtonClasses } from '@infonomic/uikit/classes/copy-button'
// Must come before `prismjs`: see prism-manual.ts.
import './prism-manual.ts'
import Prism from 'prismjs'
import 'prismjs/components/prism-typescript.js'

export type CodeLanguage = 'typescript' | 'css'

/** What Prism.tokenize returns: plain text, or a token that may nest more. */
type PrismToken = string | Prism.Token

const grammars: Record<CodeLanguage, Prism.Grammar | undefined> = {
  typescript: Prism.languages.typescript,
  css: Prism.languages.css,
}

/**
 * Tokenizes code with Prism. Pure: the same code always gives the same tokens,
 * so a view can call it, and a page with fixed samples can call it once.
 */
export const tokenize = (code: string, language: CodeLanguage): ReadonlyArray<PrismToken> => {
  const grammar = grammars[language]
  return grammar === undefined ? [code] : Prism.tokenize(code, grammar)
}

const contentOf = (content: Prism.TokenStream): ReadonlyArray<PrismToken> =>
  typeof content === 'string' ? [content] : Array.isArray(content) ? content : [content]

/**
 * Tokens as spans, for code set outside a CodeBlock: put `code-tokens` on an
 * ancestor for the palette.
 */
// Prism's own class names (`token keyword`), so the palette in code-block.css
// reads like any Prism theme. Plain text stays a text node. No keys: a token
// list is never reordered, and position keys would keep a token's old text
// when the code changes (a Model that goes from `false` to `true`).
export const Tokens = <M>(
  h: Html.H<M>,
  tokens: ReadonlyArray<PrismToken>
): Array<string | View.Content<M>> =>
  tokens.map((token): string | View.Content<M> => {
    if (typeof token === 'string') return token
    const alias = token.alias === undefined ? [] : [token.alias].flat()
    return h.span
      .class(['token', token.type, ...alias].join(' '))
      .children(Tokens(h, contentOf(token.content)))
  })

const CopyIcon = <M>(h: Html.H<M>) =>
  h.svg
    .class('code-copy-icon')
    .attr('viewBox', '0 0 15 15')
    .attr('fill', 'currentColor')
    .attr('aria-hidden', 'true')
    .children(
      h.path
        .attr('fill-rule', 'evenodd')
        .attr('clip-rule', 'evenodd')
        .attr(
          'd',
          'M1 9.50006C1 10.3285 1.67157 11.0001 2.5 11.0001H4L4 10.0001H2.5C2.22386 10.0001 2 9.7762 2 9.50006L2 2.50006C2 2.22392 2.22386 2.00006 2.5 2.00006L9.5 2.00006C9.77614 2.00006 10 2.22392 10 2.50006V4.00002H5.5C4.67158 4.00002 4 4.67159 4 5.50002V12.5C4 13.3284 4.67158 14 5.5 14H12.5C13.3284 14 14 13.3284 14 12.5V5.50002C14 4.67159 13.3284 4.00002 12.5 4.00002H11V2.50006C11 1.67163 10.3284 1.00006 9.5 1.00006H2.5C1.67157 1.00006 1 1.67163 1 2.50006V9.50006ZM5 5.50002C5 5.22388 5.22386 5.00002 5.5 5.00002H12.5C12.7761 5.00002 13 5.22388 13 5.50002V12.5C13 12.7762 12.7761 13 12.5 13H5.5C5.22386 13 5 12.7762 5 12.5V5.50002Z'
        )
    )

const CheckIcon = <M>(h: Html.H<M>) =>
  h.svg
    .class('code-copy-icon')
    .attr('viewBox', '0 0 15 15')
    .attr('fill', 'currentColor')
    .attr('aria-hidden', 'true')
    .children(
      h.path
        .attr('fill-rule', 'evenodd')
        .attr('clip-rule', 'evenodd')
        .attr(
          'd',
          'M11.4669 3.72684C11.7558 3.91574 11.8369 4.30308 11.648 4.59198L7.39799 11.092C7.29783 11.2452 7.13556 11.3467 6.95402 11.3699C6.77247 11.3931 6.58989 11.3355 6.45446 11.2124L3.70446 8.71241C3.44905 8.48022 3.43023 8.08494 3.66242 7.82953C3.89461 7.57412 4.28989 7.55529 4.5453 7.78749L6.75292 9.79441L10.6018 3.90792C10.7907 3.61902 11.178 3.53795 11.4669 3.72684Z'
        )
    )

export interface CodeBlockOptions<M> {
  readonly tokens: ReadonlyArray<PrismToken>
  readonly language: CodeLanguage
  /** A copy button in the top right corner, as in the Byline code block. */
  readonly copy?: { readonly onPress: M; readonly copied: boolean }
}

/**
 * Highlighted code, coloured like the Byline CMS code block (Prism One Light
 * and One Dark), switched by the `.dark` class on `<html>`.
 */
export const CodeBlock = <M>(h: Html.H<M>, { tokens, language, copy }: CodeBlockOptions<M>) =>
  h.div.class('code-block code-tokens').children(
    copy === undefined
      ? null
      : h.span.class(`${copyButtonClasses.container} code-copy`).children(
          h.button
            .class(
              `${buttonClasses({ variant: 'outlined', size: 'sm', shape: 'square' })} ${copyButtonClasses.root({ size: 'sm' })}`
            )
            .attr('type', 'button')
            .attr('aria-label', copy.copied ? 'Copied' : 'Copy code')
            .on('click', copy.onPress)
            .children(copy.copied ? CheckIcon(h) : CopyIcon(h)),
          // Says "Copied" to screen readers; the icon says it to everyone else.
          h.span
            .class('sr-only')
            .attr('aria-live', 'polite')
            .children(copy.copied ? 'Copied' : '')
        ),
    h.pre
      .class(`code-scroller language-${language}`)
      .attr('tabindex', '0')
      .children(h.code.class(`language-${language}`).children(Tokens(h, tokens)))
  )
