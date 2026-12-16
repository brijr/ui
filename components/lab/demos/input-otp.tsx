"use client"

import * as React from "react"
import { DotIcon } from "lucide-react"

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { Label } from "@/components/ui/label"

import { Case, Demo, Pattern } from "../demo"

function Slots({ from, count }: { from: number; count: number }) {
  return (
    <InputOTPGroup>
      {Array.from({ length: count }, (_, index) => (
        <InputOTPSlot key={from + index} index={from + index} />
      ))}
    </InputOTPGroup>
  )
}

function SixDigits() {
  return (
    <>
      <Slots from={0} count={3} />
      <InputOTPSeparator />
      <Slots from={3} count={3} />
    </>
  )
}

export default function InputOtpDemo() {
  const [code, setCode] = React.useState("")
  return (
    <>
      <Demo title="Example" preview="paper">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="input-otp-demo-code">Verification code</Label>
          <InputOTP
            id="input-otp-demo-code"
            value={code}
            onValueChange={setCode}
            maxLength={6}
            aria-describedby="input-otp-demo-code-hint"
          >
            <SixDigits />
          </InputOTP>
          <p
            id="input-otp-demo-code-hint"
            role="status"
            className="text-sm text-muted-foreground"
          >
            {code.length === 6
              ? "All six digits entered."
              : "Enter a sample six-digit code."}
          </p>
        </div>
      </Demo>
      <Demo
        title="States"
        resettable
        layout="compare"
        note="Tap any digit to focus the input. The active slot shows the caret."
      >
        <Case label="active slot · focus to preview">
          <InputOTP maxLength={6} aria-label="Focus to see the caret">
            <SixDigits />
          </InputOTP>
        </Case>
        <Case label="empty">
          <InputOTP maxLength={6} aria-label="Empty">
            <SixDigits />
          </InputOTP>
        </Case>
        <Case label="partial">
          <InputOTP maxLength={6} defaultValue="482" aria-label="Partial">
            <SixDigits />
          </InputOTP>
        </Case>
        <Case label="complete">
          <InputOTP maxLength={6} defaultValue="482913" aria-label="Complete">
            <SixDigits />
          </InputOTP>
        </Case>
        <Case label="aria-invalid">
          <InputOTP
            maxLength={6}
            defaultValue="482913"
            aria-label="Invalid"
            aria-invalid
          >
            <SixDigits />
          </InputOTP>
        </Case>
        <Case label="disabled">
          <InputOTP
            maxLength={6}
            defaultValue="123456"
            aria-label="Disabled"
            disabled
          >
            <SixDigits />
          </InputOTP>
        </Case>
        <Case label="disabled · empty">
          <InputOTP maxLength={6} aria-label="Disabled empty" disabled>
            <SixDigits />
          </InputOTP>
        </Case>
        <Case label="readOnly">
          <InputOTP
            maxLength={6}
            defaultValue="654321"
            aria-label="Read only"
            readOnly
          >
            <SixDigits />
          </InputOTP>
        </Case>
        <Case label="required">
          <InputOTP maxLength={6} aria-label="Required" required>
            <SixDigits />
          </InputOTP>
        </Case>
      </Demo>
      <Demo title="Patterns" layout="patterns">
        <Pattern title="Lengths and groups" layout="stack">
          <Case label="maxLength 4 · one group">
            <InputOTP maxLength={4} defaultValue="27" aria-label="PIN">
              <Slots from={0} count={4} />
            </InputOTP>
          </Case>
          <Case label="maxLength 6 · one group">
            <InputOTP maxLength={6} aria-label="Six digits, one group">
              <Slots from={0} count={6} />
            </InputOTP>
          </Case>
          <Case label="maxLength 6 · 2 groups · separator">
            <InputOTP maxLength={6} aria-label="Six digits, two groups">
              <SixDigits />
            </InputOTP>
          </Case>
          <Case label="maxLength 6 · 3 groups">
            <InputOTP
              maxLength={6}
              defaultValue="1234"
              aria-label="Three groups"
            >
              <Slots from={0} count={2} />
              <InputOTPSeparator />
              <Slots from={2} count={2} />
              <InputOTPSeparator />
              <Slots from={4} count={2} />
            </InputOTP>
          </Case>
          <Case label="maxLength 8 · alphanumeric">
            <InputOTP
              maxLength={8}
              pattern="alphanumeric"
              defaultValue="ab12cd"
              aria-label="Recovery code"
            >
              <Slots from={0} count={4} />
              <InputOTPSeparator />
              <Slots from={4} count={4} />
            </InputOTP>
          </Case>
          <Case label="maxLength 12 · many slots">
            <InputOTP
              maxLength={12}
              pattern="alphanumeric"
              aria-label="License key"
            >
              <Slots from={0} count={4} />
              <InputOTPSeparator />
              <Slots from={4} count={4} />
              <InputOTPSeparator />
              <Slots from={8} count={4} />
            </InputOTP>
          </Case>
        </Pattern>
        <Pattern title="Separator">
          <Case label="default">
            <InputOTP maxLength={4} aria-label="Default separator">
              <Slots from={0} count={2} />
              <InputOTPSeparator />
              <Slots from={2} count={2} />
            </InputOTP>
          </Case>
          <Case label="icon child">
            <InputOTP maxLength={4} aria-label="Dot separator">
              <Slots from={0} count={2} />
              <InputOTPSeparator>
                <DotIcon className="size-4" aria-hidden="true" />
              </InputOTPSeparator>
              <Slots from={2} count={2} />
            </InputOTP>
          </Case>
          <Case label="text child">
            <InputOTP maxLength={4} aria-label="Slash separator">
              <Slots from={0} count={2} />
              <InputOTPSeparator>/</InputOTPSeparator>
              <Slots from={2} count={2} />
            </InputOTP>
          </Case>
        </Pattern>
        <Pattern title="With label" layout="stack">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="input-otp-demo-expired">Verification code</Label>
            <InputOTP
              id="input-otp-demo-expired"
              maxLength={6}
              defaultValue="482913"
              aria-invalid
              aria-describedby="input-otp-demo-expired-error"
            >
              <SixDigits />
            </InputOTP>
            <p
              id="input-otp-demo-expired-error"
              className="text-xs text-destructive"
            >
              That code has expired. Request a new one.
            </p>
          </div>
        </Pattern>
      </Demo>
    </>
  )
}
