"use client"

import * as React from "react"
import {
  ChevronsUpDownIcon,
  CreditCardIcon,
  LogOutIcon,
  SettingsIcon,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuGroupLabel,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const defaultUser = { name: "Hollis Grant", initials: "HG" }

const defaultWorkspaces = ["Acme", "Northwind", "Personal"]

export default function AccountMenu({
  user = defaultUser,
  workspaces = defaultWorkspaces,
}: {
  user?: { name: string; initials: string }
  workspaces?: string[]
}) {
  const [workspace, setWorkspace] = React.useState(workspaces[0])

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="outline"
            size="lg"
            className="w-full justify-start"
          />
        }
      >
        <Avatar className="size-6">
          <AvatarFallback aria-hidden="true">{user.initials}</AvatarFallback>
        </Avatar>
        <span className="min-w-0 truncate">{user.name}</span>
        <span className="me-auto max-w-2/5 min-w-0 shrink-0 truncate text-start font-normal text-muted-foreground">
          {workspace}
        </span>
        <ChevronsUpDownIcon aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        <DropdownMenuGroup>
          <DropdownMenuGroupLabel>Workspace</DropdownMenuGroupLabel>
          <DropdownMenuRadioGroup
            value={workspace}
            onValueChange={(next) => setWorkspace(next as string)}
          >
            {workspaces.map((name) => (
              <DropdownMenuRadioItem key={name} value={name}>
                {name}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <SettingsIcon />
          Settings
        </DropdownMenuItem>
        <DropdownMenuItem>
          <CreditCardIcon />
          Billing
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <LogOutIcon />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
