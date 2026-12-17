"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Resizable,
  ResizableGrip,
  ResizableHandle,
  ResizablePanel,
  createResizableController,
} from "@/components/ui/resizable"
import { ScrollArea } from "@/components/ui/scroll-area"

import { Case, Demo, Pattern } from "../demo"

function Pane({ children }: { children: React.ReactNode }) {
  return <div className="p-4 text-sm">{children}</div>
}

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-48 w-full overflow-hidden rounded-xl border bg-card">
      {children}
    </div>
  )
}

export default function ResizableDemo() {
  const [controller] = React.useState(createResizableController)

  return (
    <>
      <Demo title="Example" preview="wide">
        <div className="w-full max-w-2xl">
          <Frame>
            <Resizable>
              <ResizablePanel defaultSize={35} minSize={20}>
                <Pane>Files</Pane>
              </ResizablePanel>
              <ResizableHandle aria-label="Resize the file list">
                <ResizableGrip />
              </ResizableHandle>
              <ResizablePanel minSize={40}>
                <Resizable orientation="vertical">
                  <ResizablePanel defaultSize={60} minSize={30}>
                    <Pane>Editor</Pane>
                  </ResizablePanel>
                  <ResizableHandle aria-label="Resize the terminal">
                    <ResizableGrip />
                  </ResizableHandle>
                  <ResizablePanel minSize={30}>
                    <Pane>Terminal</Pane>
                  </ResizablePanel>
                </Resizable>
              </ResizablePanel>
            </Resizable>
          </Frame>
        </div>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern
          title="Orientation"
          layout="stack"
          note="Give the group a size. Drag a handle, or focus it and use the arrow keys."
        >
          <Case label="horizontal" className="w-full max-w-2xl">
            <Frame>
              <Resizable>
                <ResizablePanel defaultSize={30} minSize={20}>
                  <Pane>Files</Pane>
                </ResizablePanel>
                <ResizableHandle aria-label="Resize files" />
                <ResizablePanel minSize={30}>
                  <Pane>Editor</Pane>
                </ResizablePanel>
              </Resizable>
            </Frame>
          </Case>
          <Case label="vertical · grip" className="w-full max-w-2xl">
            <Frame>
              <Resizable orientation="vertical">
                <ResizablePanel defaultSize={60} minSize={25}>
                  <Pane>Editor</Pane>
                </ResizablePanel>
                <ResizableHandle aria-label="Resize terminal">
                  <ResizableGrip />
                </ResizableHandle>
                <ResizablePanel minSize={25}>
                  <Pane>Terminal</Pane>
                </ResizablePanel>
              </Resizable>
            </Frame>
          </Case>
        </Pattern>
        <Pattern title="Collapsible" layout="stack">
          <Case
            label="collapsible · controller · px"
            className="w-full max-w-2xl"
          >
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                controller.isCollapsed(0)
                  ? controller.expand(0)
                  : controller.collapse(0)
              }
            >
              Toggle sidebar
            </Button>
            <Frame>
              <Resizable controller={controller}>
                <ResizablePanel defaultSize="200px" minSize="160px" collapsible>
                  <Pane>Sidebar</Pane>
                </ResizablePanel>
                <ResizableHandle aria-label="Resize sidebar">
                  <ResizableGrip />
                </ResizableHandle>
                <ResizablePanel minSize={40}>
                  <Pane>Enter on the handle collapses the sidebar.</Pane>
                </ResizablePanel>
              </Resizable>
            </Frame>
          </Case>
          <Case label="disabled" className="w-full max-w-2xl">
            <Frame>
              <Resizable disabled>
                <ResizablePanel defaultSize={40}>
                  <Pane>Fixed</Pane>
                </ResizablePanel>
                <ResizableHandle aria-label="Disabled handle" />
                <ResizablePanel>
                  <Pane>Fixed</Pane>
                </ResizablePanel>
              </Resizable>
            </Frame>
          </Case>
          <Case label="overflowing content" className="w-full max-w-2xl">
            <Frame>
              <Resizable>
                <ResizablePanel defaultSize={50} minSize={20}>
                  <ScrollArea aria-label="Lines" className="h-full">
                    <Pane>
                      {Array.from({ length: 20 }, (_, index) => (
                        <p key={index}>Line {index + 1}</p>
                      ))}
                    </Pane>
                  </ScrollArea>
                </ResizablePanel>
                <ResizableHandle aria-label="Resize lines" />
                <ResizablePanel minSize={20}>
                  <Pane>The left panel scrolls.</Pane>
                </ResizablePanel>
              </Resizable>
            </Frame>
          </Case>
        </Pattern>
      </Demo>
    </>
  )
}
