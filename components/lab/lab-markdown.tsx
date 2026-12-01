import { memo } from "react"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

import { markdownComponents } from "@/components/ui/markdown"

const plugins = [remarkGfm]

/**
 * The lab's parser. The kit has none, so apps bring their own. Memoized, so a
 * streaming reply doesn't parse every other reply again.
 */
export const LabMarkdown = memo(function LabMarkdown({
  children,
}: {
  children: string
}) {
  return (
    <ReactMarkdown remarkPlugins={plugins} components={markdownComponents}>
      {children}
    </ReactMarkdown>
  )
})
