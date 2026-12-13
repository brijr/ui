import type { screenInstall } from "./screens/install"
import { createHash } from "node:crypto"
import { Button } from "@/components/ui/button"
import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockCopy,
  CodeBlockTitle,
  CodeBlockHeader,
} from "@/components/ui/code-block"
import { CopyButton } from "@/components/ui/copy-button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import { highlight } from "./highlight"
import { HighlightedSource } from "./highlighted"

/** The command that installs every kit component a file imports. */
function addCommand(code: string) {
  const names = [...code.matchAll(/@\/components\/ui\/([\w-]+)/g)].map(
    ([, name]) => `@brijr/${name}`
  )
  // A toast needs an OverlayHost on the page, which the file doesn't import.
  if (names.includes("@brijr/toast")) names.push("@brijr/overlay-host")
  return `npx shadcn@latest add ${[...new Set(names)].join(" ")}`
}

function Highlighted({ code, lang }: { code: string; lang: "tsx" | "bash" }) {
  // Each token sets --l and --d; this picks the theme's.
  return (
    <span
      className="*:text-(--l) max-sm:text-xs dark:*:text-(--d)"
      dangerouslySetInnerHTML={{ __html: highlight(code, lang) }}
    />
  )
}

/** One example, with its source a press away. */
export function ExampleTile({
  name,
  title,
  code,
  children,
}: {
  name: string
  title: string
  code: string
  children: React.ReactNode
}) {
  return (
    <div id={name} className="flex min-w-0 scroll-mt-16 flex-col gap-2">
      {children}
      <div className="flex items-center gap-1 pointer-coarse:gap-3">
        <span className="min-w-0 flex-1 text-xs text-muted-foreground">
          {title}
        </span>
        <ExampleActions name={name} title={title} code={code} />
      </div>
    </div>
  )
}

export function ExampleActions({
  inToolbar = false,
  install,
  name,
  title,
  code,
}: {
  name: string
  title: string
  code: string
  inToolbar?: boolean
  install?: ReturnType<typeof screenInstall>
}) {
  const command = install?.command ?? addCommand(code)
  const usage = install && `import Screen from "${install.module}"`
  // Pin the optional markup to this exact build, even across deployments.
  const digest = createHash("sha256")
    .update(highlight(code, "tsx"))
    .digest("base64")
  return (
    <>
      <Dialog>
        <DialogTrigger
          render={
            <Button
              variant="ghost"
              size={inToolbar ? "sm" : "xs"}
              aria-label={`Show the code for ${title}`}
            />
          }
        >
          Code
        </DialogTrigger>
        <DialogContent className="sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>
              {install
                ? install.assets
                  ? "Run from your @brijr project root to add the screen and its sample images."
                  : "Run from your @brijr project root to add the screen and its components."
                : "Add the components it uses, then copy the file."}
            </DialogDescription>
          </DialogHeader>
          <div className="flex min-w-0 flex-col gap-3">
            <CodeBlock
              code={command}
              language="bash"
              filename={install ? "Install screen" : undefined}
            >
              <CodeBlockHeader>
                <CodeBlockTitle />
                <CodeBlockCopy label="Copy install command" />
              </CodeBlockHeader>
              <CodeBlockContent wrap>
                <Highlighted code={command} lang="bash" />
              </CodeBlockContent>
            </CodeBlock>
            {usage && (
              <CodeBlock code={usage} filename="Import" language="tsx">
                <CodeBlockHeader>
                  <CodeBlockTitle />
                  <CodeBlockCopy label="Copy import" />
                </CodeBlockHeader>
                <CodeBlockContent wrap>
                  <Highlighted code={usage} lang="tsx" />
                </CodeBlockContent>
              </CodeBlock>
            )}
            <CodeBlock
              code={code}
              filename={install ? `Lab source · ${name}.tsx` : `${name}.tsx`}
              language="tsx"
              className="max-h-96"
            >
              <CodeBlockHeader />
              <CodeBlockContent>
                <HighlightedSource
                  code={code}
                  url={`/highlights/${inToolbar ? "screens" : "examples"}-${name}`}
                  integrity={`sha256-${digest}`}
                />
              </CodeBlockContent>
            </CodeBlock>
          </div>
        </DialogContent>
      </Dialog>
      <div className={inToolbar ? "hidden sm:flex" : "flex"}>
        <CopyButton
          value={code}
          size={inToolbar ? "icon-sm" : "icon-xs"}
          label={`Copy the code for ${title}`}
        />
      </div>
    </>
  )
}
