import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

import { markdownComponents } from "@/components/ui/markdown"

/** The lab's parser. The kit has none, so apps bring their own. */
export function LabMarkdown({ children }: { children: string }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
      {children}
    </ReactMarkdown>
  )
}
