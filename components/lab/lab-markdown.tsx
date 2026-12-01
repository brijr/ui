import * as React from "react"

import {
  MarkdownLink,
  MarkdownPre,
  MarkdownTable,
} from "@/components/ui/markdown"

/**
 * Just enough Markdown for the lab's own sample text: headings, paragraphs,
 * lists, tables, fences, bold, code and links. Apps use a real parser.
 */
export function LabMarkdown({ children }: { children: string }) {
  return blocksOf(children).map((block, index) => (
    <React.Fragment key={index}>{renderBlock(block)}</React.Fragment>
  ))
}

function blocksOf(text: string) {
  const blocks: string[] = []
  let lines: string[] = []
  let fenced = false

  for (const line of text.split("\n")) {
    const fence = line.startsWith("```")
    if (!fenced && (line === "" || fence) && lines.length > 0) {
      blocks.push(lines.join("\n"))
      lines = []
    }
    if (line !== "" || fenced) lines.push(line)
    if (fence && fenced) {
      blocks.push(lines.join("\n"))
      lines = []
    }
    if (fence) fenced = !fenced
  }
  if (lines.length > 0) blocks.push(lines.join("\n"))
  return blocks
}

function renderBlock(block: string) {
  const lines = block.split("\n")

  if (block.startsWith("```")) {
    const language = lines[0].slice(3).trim()
    const last = lines.length > 1 && lines[lines.length - 1] === "```"
    return (
      <MarkdownPre>
        <code className={language ? `language-${language}` : undefined}>
          {lines.slice(1, last ? -1 : undefined).join("\n")}
        </code>
      </MarkdownPre>
    )
  }
  const heading = /^(#{1,3}) (.*)/.exec(block)
  if (heading) {
    const Heading = `h${heading[1].length}` as "h1" | "h2" | "h3"
    return <Heading>{inline(heading[2])}</Heading>
  }
  if (block.startsWith("|")) {
    const [head, , ...rows] = lines.map((line) =>
      line
        .split("|")
        .slice(1, -1)
        .map((cell) => cell.trim())
    )
    return (
      <MarkdownTable>
        <thead>
          <tr>
            {head.map((cell, i) => (
              <th key={i}>{inline(cell)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, i) => (
                <td key={i}>{inline(cell)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </MarkdownTable>
    )
  }
  if (/^- /.test(block)) {
    return (
      <ul>
        {lines.map((line, i) => (
          <li key={i}>{inline(line.replace(/^- ?/, ""))}</li>
        ))}
      </ul>
    )
  }
  if (/^\d+\. /.test(block)) {
    return (
      <ol>
        {lines.map((line, i) => (
          <li key={i}>{inline(line.replace(/^\d+\. ?/, ""))}</li>
        ))}
      </ol>
    )
  }
  return <p>{inline(block)}</p>
}

function inline(text: string) {
  return text
    .split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/)
    .map((part, index) => {
      if (/^`.+`$/.test(part))
        return <code key={index}>{part.slice(1, -1)}</code>
      if (/^\*\*.+\*\*$/.test(part)) {
        return <strong key={index}>{part.slice(2, -2)}</strong>
      }
      const link = /^\[(.+)\]\((.+)\)$/.exec(part)
      if (link) {
        return (
          <MarkdownLink key={index} href={link[2]}>
            {link[1]}
          </MarkdownLink>
        )
      }
      return part
    })
}
