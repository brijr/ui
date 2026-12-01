import { Button } from "@/components/ui/button"
import {
  CodeBlock,
  CodeBlockContent,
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

/** The command that installs every kit component a file imports. */
function addCommand(code: string) {
  const names = [...code.matchAll(/@\/components\/ui\/([\w-]+)/g)].map(
    ([, name]) => `@brijr/${name}`
  )
  // A toast needs an OverlayHost on the page, which the file doesn't import.
  if (names.includes("@brijr/toast")) names.push("@brijr/overlay-host")
  return `npx shadcn@latest add ${[...new Set(names)].join(" ")}`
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
      <div className="flex items-center gap-1">
        <code className="min-w-0 flex-1 truncate font-mono text-xs text-muted-foreground">
          {name}
        </code>
        <Dialog>
          <DialogTrigger
            render={
              <Button
                variant="ghost"
                size="xs"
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
                Add the components it uses, then copy the file.
              </DialogDescription>
            </DialogHeader>
            <div className="flex min-w-0 flex-col gap-3">
              <CodeBlock code={addCommand(code)} language="bash">
                <CodeBlockHeader />
                <CodeBlockContent wrap />
              </CodeBlock>
              <CodeBlock
                code={code}
                filename={`${name}.tsx`}
                language="tsx"
                className="max-h-96"
              />
            </div>
          </DialogContent>
        </Dialog>
        <CopyButton
          value={code}
          size="icon-xs"
          label={`Copy the code for ${title}`}
        />
      </div>
    </div>
  )
}
