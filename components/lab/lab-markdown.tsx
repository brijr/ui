import { memo } from "react"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

import { markdownComponents } from "@/components/ui/markdown"

type Node = {
  type: string
  tagName?: string
  value?: string
  properties?: Record<string, unknown>
  children?: Node[]
}

/**
 * Wraps each word in a span, so Markdown's streaming fade reaches single
 * words. React keys the spans by position, so the words already shown keep
 * their element and only the new ones fade. Code keeps its text whole.
 */
function rehypeWords() {
  const split = (node: Node) => {
    if (!node.children || node.tagName === "pre" || node.tagName === "code") {
      return
    }
    node.children = node.children.flatMap((child): Node[] => {
      if (child.type !== "text" || !child.value?.trim()) {
        split(child)
        return [child]
      }
      return (child.value.match(/\s*\S+\s*/g) ?? []).map((word) => ({
        type: "element",
        tagName: "span",
        properties: {},
        children: [{ type: "text", value: word }],
      }))
    })
  }
  return split
}

const plugins = [remarkGfm]
const wordPlugins = [rehypeWords]

/**
 * The lab's parser. The kit has none, so apps bring their own. Memoized, so a
 * streaming reply doesn't parse every other reply again. `words` splits the
 * text into words while a reply streams in.
 */
export const LabMarkdown = memo(function LabMarkdown({
  children,
  words,
}: {
  children: string
  words?: boolean
}) {
  return (
    <ReactMarkdown
      remarkPlugins={plugins}
      rehypePlugins={words ? wordPlugins : undefined}
      components={markdownComponents}
    >
      {children}
    </ReactMarkdown>
  )
})
