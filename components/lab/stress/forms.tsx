"use client"

import * as React from "react"
import {
  ArrowUpIcon,
  DownloadIcon,
  LoaderCircleIcon,
  SearchIcon,
} from "lucide-react"
import InvitePeople from "@/components/lab/examples/invite-people"
import FilterList from "@/components/lab/examples/filter-list"
import PlanPicker from "@/components/lab/examples/plan-picker"
import NotificationSettings from "@/components/lab/examples/notification-settings"
import UploadFiles from "@/components/lab/examples/upload"
import Schedule from "@/components/lab/examples/schedule"
import SignIn from "@/components/lab/examples/sign-in"
import VerifyCode from "@/components/lab/examples/verify-code"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Checkbox } from "@/components/ui/checkbox"
import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerAreaCanvas,
  ColorPickerAreaThumb,
  ColorPickerChannelInput,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerSwatch,
} from "@/components/ui/color-picker"
import { CopyButton } from "@/components/ui/copy-button"
import { DateInput } from "@/components/ui/date-input"
import { DatePicker } from "@/components/ui/date-picker"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { FileInput } from "@/components/ui/file-input"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { Label } from "@/components/ui/label"
import { NumberInput } from "@/components/ui/number-input"
import {
  PasswordInput,
  PasswordInputControl,
  PasswordInputToggle,
} from "@/components/ui/password-input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Slider, SliderValue } from "@/components/ui/slider"
import { Textarea } from "@/components/ui/textarea"
import { TimeInput } from "@/components/ui/time-input"
import type { Dataset, StressFixture } from "./types"

/* ------------------------------------------------------------------------ */
/* Data                                                                     */
/* ------------------------------------------------------------------------ */

export type Option = { value: string; label: string }

export function by<T>(data: Dataset, sets: Record<Dataset, T>): T {
  return sets[data]
}

// A real time zone list: the longest IANA names, as an app shows them.
const demoOptions: Option[] = [
  { value: "lis", label: "Lisbon" },
  { value: "ber", label: "Berlin" },
  { value: "tok", label: "Tokyo" },
]

const worstOptions: Option[] = [
  {
    value: "ind",
    label:
      "(UTC−05:00) America/Indiana/Indianapolis, Eastern Time (US & Canada)",
  },
  { value: "j", label: "Jo" },
  {
    value: "kir",
    label: "(UTC+14:00) Pacific/Kiritimati, Line Islands Time",
  },
  {
    value: "de",
    label: "Benachrichtigungseinstellungen für Arbeitsbereichsadministratoren",
  },
  { value: "vn", label: "Đặng Thị Ngọc Hân" },
  { value: "cn", label: "王秀英" },
  { value: "ar", label: "نور الهدى عبد الرحمن" },
  {
    value: "email",
    label: "bartholomew.fitzgerald@northwind-industries-holdings.example.com",
  },
]

const hugeOptions: Option[] = Array.from({ length: 1000 }, (_, index) => ({
  value: `project-${index}`,
  label: `Project ${(index + 1).toLocaleString("en-US")}: ${
    worstOptions[index % worstOptions.length].label
  }`,
}))

export function options(data: Dataset) {
  return by(data, {
    demo: demoOptions,
    worst: worstOptions,
    empty: [],
    one: worstOptions.slice(0, 1),
    huge: hugeOptions,
  })
}

/** The value a control starts with: the longest label in the worst case. */
export function firstValue(data: Dataset) {
  const list = options(data)
  return list[0]?.value ?? null
}

export function labelOf(list: Option[], value: string) {
  return list.find((option) => option.value === value)?.label ?? value
}

function Row({
  label,
  className,
  children,
}: {
  label: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={className ?? "flex flex-col gap-2"}>
      <span className="font-mono text-xs text-muted-foreground">{label}</span>
      {children}
    </div>
  )
}

/** Each fixture shows the component at its common width and at 320px. */
export function Widths({
  children,
}: {
  children: (width: string) => React.ReactNode
}) {
  return (
    <div className="flex flex-wrap items-start gap-8">
      <Row label="w-80 (320px)" className="flex w-80 max-w-full flex-col gap-2">
        {children("320")}
      </Row>
      <Row
        label="w-full max-w-md"
        className="flex w-full max-w-md flex-col gap-2"
      >
        {children("md")}
      </Row>
    </div>
  )
}

export function choices(data: Dataset) {
  return by(data, {
    demo: [
      {
        value: "a",
        label: "Payments",
        description: "When an invoice is paid.",
      },
      {
        value: "b",
        label: "Mentions",
        description: "When someone writes to you.",
      },
    ],
    worst: [
      {
        value: "a",
        label:
          "Benachrichtigungen über fehlgeschlagene Zahlungen und abgelehnte Kreditkarten",
        description:
          "Wir senden sie an bartholomew.fitzgerald@northwind-industries-holdings.example.com, sobald eine Rechnung bezahlt oder eine Karte abgelehnt wird.",
      },
      { value: "b", label: "Jo", description: "" },
      {
        value: "c",
        label: "Paramètres de confidentialité et de sécurité",
        description:
          "Đặng Thị Ngọc Hân and 1,283 other members of Northwind Industries Holdings can see this.",
      },
    ],
    empty: [],
    one: [{ value: "a", label: "Payments", description: "" }],
    huge: Array.from({ length: 40 }, (_, index) => ({
      value: `n${index}`,
      label: `Notification rule ${index + 1}`,
      description: "",
    })),
  })
}

function FieldFixture({ data }: { data: Dataset }) {
  const copy = by(data, {
    demo: {
      label: "Email",
      description: "We never share it.",
      error: "Enter a full email address.",
      value: "lena@example.com",
    },
    worst: {
      label:
        "E-Mail-Adresse für Rechnungsbenachrichtigungen und Zahlungsbelege",
      description:
        "Wir senden Rechnungen, Zahlungsbelege und Mahnungen an diese Adresse. Sie können sie jederzeit in den Arbeitsbereichseinstellungen ändern.",
      error:
        "bartholomew.fitzgerald@northwind-industries-holdings.example.com ist bereits mit einem anderen Arbeitsbereich verknüpft. Bitten Sie den Inhaber, die Adresse freizugeben, oder verwenden Sie eine andere.",
      value: "bartholomew.fitzgerald@northwind-industries-holdings.example.com",
    },
    empty: { label: "", description: "", error: "", value: "" },
    one: { label: "A", description: "", error: "!", value: "a@b.test" },
    huge: {
      label: "Email",
      description: "",
      error: Array.from(
        { length: 6 },
        () => "Enter a full email address, like name@example.com."
      ).join(" "),
      value: "first.last+billing-notifications@example.com",
    },
  })
  const consent = by(data, {
    demo: {
      label: "I accept the terms",
      error: "Accept the terms to continue.",
    },
    worst: {
      label:
        "Ich stimme den Allgemeinen Geschäftsbedingungen und der Datenschutzerklärung von Northwind Industries Holdings zu",
      error:
        "Bitte stimmen Sie den Allgemeinen Geschäftsbedingungen zu, bevor Sie fortfahren.",
    },
    empty: { label: "", error: "" },
    one: { label: "A", error: "!" },
    huge: {
      label: "I accept the terms",
      error: Array.from(
        { length: 6 },
        () => "Accept the terms to continue."
      ).join(" "),
    },
  })
  return (
    <Widths>
      {() => (
        <>
          <Field invalid>
            <FieldLabel>{copy.label}</FieldLabel>
            <Input defaultValue={copy.value} required />
            {copy.description ? (
              <FieldDescription>{copy.description}</FieldDescription>
            ) : null}
            <FieldError>{copy.error}</FieldError>
          </Field>
          <FieldSet>
            <FieldLegend>{copy.label || "Contact"}</FieldLegend>
            <Field>
              <FieldLabel>{copy.label}</FieldLabel>
              <Input defaultValue={copy.value} required />
            </Field>
          </FieldSet>
          <Field orientation="horizontal" invalid>
            <Checkbox required />
            <FieldContent>
              <FieldLabel>{consent.label}</FieldLabel>
              {copy.description ? (
                <FieldDescription>{copy.description}</FieldDescription>
              ) : null}
              <FieldError>{consent.error}</FieldError>
            </FieldContent>
          </Field>
          <Field disabled>
            <FieldLabel>{copy.label}</FieldLabel>
            <Input defaultValue={copy.value} />
            {copy.description ? (
              <FieldDescription>{copy.description}</FieldDescription>
            ) : null}
          </Field>
          {data === "worst" ? (
            <Field invalid>
              <FieldLabel>
                البريد الإلكتروني لإشعارات الفواتير وإيصالات الدفع
              </FieldLabel>
              <Input
                defaultValue="nour.alhuda@northwind-industries-holdings.example.com"
                required
              />
              <FieldDescription>
                نرسل الفواتير وإيصالات الدفع والتذكيرات إلى هذا العنوان.
              </FieldDescription>
              <FieldError>
                العنوان
                bartholomew.fitzgerald@northwind-industries-holdings.example.com
                مرتبط بالفعل بمساحة عمل أخرى.
              </FieldError>
            </Field>
          ) : null}
        </>
      )}
    </Widths>
  )
}

/* ------------------------------------------------------------------------ */
/* Text entry: Input, Input Group, Textarea, Number, OTP                    */
/* ------------------------------------------------------------------------ */

function InputFixture({ data }: { data: Dataset }) {
  const value = by(data, {
    demo: "lena@example.com",
    worst: "bartholomew.fitzgerald@northwind-industries-holdings.example.com",
    empty: "",
    one: "a@b.test",
    huge: "https://example.com/workspaces/acme/projects/q3-launch/docs/9f8e7d6c5b4a?tab=comments&filter=unresolved",
  })
  const prefix = by(data, {
    demo: "acme.com/",
    worst: "northwind-industries-holdings.example.com/workspaces/",
    empty: "acme.com/",
    one: "a/",
    huge: "northwind-industries-holdings.example.com/workspaces/",
  })
  const copy = by(data, {
    demo: {
      placeholder: "Search projects",
      action: "Search",
      name: "Lena Ortiz",
      comment: "",
      count: "0 of 280",
    },
    worst: {
      placeholder: "Geben Sie die E-Mail-Adresse Ihres Rechnungskontakts ein",
      action: "Gutscheincode einlösen",
      name: "نور الهدى عبد الرحمن",
      comment:
        "تمت مراجعة الفاتورة رقم INV-2026-001284 وإرسالها إلى bartholomew.fitzgerald@northwind-industries-holdings.example.com.",
      count: "1.284 von 2.000 Zeichen",
    },
    empty: { placeholder: "", action: "Go", name: "", comment: "", count: "" },
    one: {
      placeholder: "a",
      action: "Go",
      name: "J",
      comment: "k",
      count: "1",
    },
    huge: {
      placeholder:
        "Search 1,284,000 projects, people, files and comments in Northwind Industries Holdings",
      action: "Search",
      name: "Đặng Thị Ngọc Hân",
      comment: "Line\n".repeat(80),
      count: "279 of 280",
    },
  })
  return (
    <Widths>
      {() => (
        <>
          <Input aria-label="Email" defaultValue={value} placeholder="Email" />
          <Input aria-label="Billing email" placeholder={copy.placeholder} />
          <Input aria-label="Full name" defaultValue={copy.name} />
          <InputGroup>
            <InputGroupAddon>
              <InputGroupText>{prefix}</InputGroupText>
            </InputGroupAddon>
            <InputGroupInput aria-label="Workspace URL" defaultValue="acme" />
          </InputGroup>
          <InputGroup>
            <InputGroupInput aria-label="Price" defaultValue="12,345,678.90" />
            <InputGroupAddon align="inline-end">
              <InputGroupText>USD per seat, billed yearly</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
          <InputGroup>
            <InputGroupAddon>
              <SearchIcon aria-hidden="true" />
            </InputGroupAddon>
            <InputGroupInput
              aria-label="Search"
              placeholder={copy.placeholder}
              defaultValue={data === "demo" ? undefined : value}
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton variant="secondary">
                {copy.action}
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
          <InputGroup>
            <InputGroupTextarea
              aria-label="Comment"
              placeholder={copy.placeholder}
              defaultValue={copy.comment}
            />
            <InputGroupAddon align="block-end">
              <InputGroupText>{copy.count}</InputGroupText>
              <InputGroupButton
                variant="default"
                size="icon-xs"
                aria-label="Post"
                className="ms-auto"
              >
                <ArrowUpIcon />
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </>
      )}
    </Widths>
  )
}

function TextareaFixture({ data }: { data: Dataset }) {
  const value = by(data, {
    demo: "Looks good to me.",
    worst: `${"Wir haben die Abrechnung für Northwind Industries Holdings überprüft, und bartholomew.fitzgerald@northwind-industries-holdings.example.com bestätigt die Änderung. ".repeat(12)}https://example.com/workspaces/acme/projects/q3-launch/docs/9f8e7d6c5b4a?tab=comments&filter=unresolved`,
    empty: "",
    one: "k",
    huge: "Line\n".repeat(80),
  })
  const placeholder = by(data, {
    demo: "Add a note",
    worst:
      "Beschreiben Sie, was sich geändert hat und warum, damit Ihr Team die Rechnungsänderung nachvollziehen kann.",
    empty: "",
    one: "a",
    huge: "Add a note",
  })
  return (
    <Widths>
      {() => (
        <>
          <Field>
            <FieldLabel>Notes</FieldLabel>
            <Textarea defaultValue={value} />
          </Field>
          <Field>
            <FieldLabel>Summary</FieldLabel>
            <Textarea placeholder={placeholder} />
          </Field>
        </>
      )}
    </Widths>
  )
}

function NumberInputFixture({ data }: { data: Dataset }) {
  // A 32-bit integer column, then the largest whole number a JS number keeps.
  const count = by(data, {
    demo: 24,
    worst: 2147483647,
    empty: null,
    one: 1,
    huge: 9007199254740991,
  })
  // A decimal(15,2) balance, overdrawn.
  const balance = by(data, {
    demo: -24,
    worst: -12345678901.23,
    empty: null,
    one: -1,
    huge: -9999999999999.99,
  })
  return (
    <Widths>
      {() => (
        <>
          <Field>
            <FieldLabel>Seats</FieldLabel>
            <NumberInput defaultValue={count} />
          </Field>
          <Field>
            <FieldLabel>Budget</FieldLabel>
            <NumberInput
              defaultValue={balance}
              format={{ style: "currency", currency: "EUR" }}
              locale="de-DE"
            />
          </Field>
          <Field>
            <FieldLabel>Budget (en-IN)</FieldLabel>
            <NumberInput
              defaultValue={balance}
              format={{ style: "currency", currency: "INR" }}
              locale="en-IN"
            />
          </Field>
          <Field>
            <FieldLabel>الميزانية (ar-EG)</FieldLabel>
            <NumberInput
              defaultValue={balance}
              format={{ style: "currency", currency: "EGP" }}
              locale="ar-EG"
            />
          </Field>
          <div className="w-32">
            <Field>
              <FieldLabel>Quantity (w-32)</FieldLabel>
              <NumberInput defaultValue={count} />
            </Field>
          </div>
        </>
      )}
    </Widths>
  )
}

function OTPSlots({ from, count }: { from: number; count: number }) {
  return (
    <InputOTPGroup>
      {Array.from({ length: count }, (_, index) => (
        <InputOTPSlot key={from + index} index={from + index} />
      ))}
    </InputOTPGroup>
  )
}

function InputOTPFixture({ data }: { data: Dataset }) {
  const length = data === "huge" || data === "worst" ? 8 : 6
  const code = data === "empty" ? "" : "48291377".slice(0, length)
  const key = by(data, {
    demo: "K7Q2M9",
    worst: "K7Q2M9X4B8T1",
    empty: "",
    one: "K",
    huge: "K7Q2M9X4B8T1",
  })
  const error = by(data, {
    demo: "That code has expired.",
    worst:
      "Dieser Code ist abgelaufen. Fordern Sie unter bartholomew.fitzgerald@northwind-industries-holdings.example.com einen neuen an.",
    empty: "",
    one: "!",
    huge: "That code has expired.",
  })
  return (
    <Widths>
      {() => (
        <>
          <Field>
            <FieldLabel>Code</FieldLabel>
            <InputOTP maxLength={length} defaultValue={code}>
              <OTPSlots from={0} count={length / 2} />
              <InputOTPSeparator />
              <OTPSlots from={length / 2} count={length / 2} />
            </InputOTP>
          </Field>
          {/* Sized to its content, like a form column with items-start. */}
          <div className="flex flex-col items-start">
            <Field invalid>
              <FieldLabel>Code (items-start)</FieldLabel>
              <InputOTP maxLength={length} defaultValue={code}>
                <OTPSlots from={0} count={length} />
              </InputOTP>
              <FieldError>{error}</FieldError>
            </Field>
          </div>
          <Field>
            <FieldLabel>License key</FieldLabel>
            <InputOTP maxLength={12} pattern="alphanumeric" defaultValue={key}>
              <OTPSlots from={0} count={4} />
              <InputOTPSeparator />
              <OTPSlots from={4} count={4} />
              <InputOTPSeparator />
              <OTPSlots from={8} count={4} />
            </InputOTP>
          </Field>
        </>
      )}
    </Widths>
  )
}

/* ------------------------------------------------------------------------ */
/* Password Input                                                           */
/* ------------------------------------------------------------------------ */

// 128 characters, the longest a password manager generates.
const generatedPassword =
  "q7#Vt9!mZ2$wR4^kP8&xL1*nB6@hD3%g" +
  "F5(sJ0)cY7_eU2+aT9=oI4~lK8?uM1-v" +
  "Hx3;Qp6:Wd8<Nr2>Ej5|Gb7{Ty4}Ck9." +
  "Zm1,Ls6/Ao3[Fe8]Vi2Ru7Bq4Xn0Pw5S"

// A 24-word recovery phrase, shown as text.
const recoveryPhrase =
  "abandon ability able about above absent absorb abstract absurd abuse access accident account accuse achieve acid acoustic acquire across act action actor actress actual"

function PasswordInputFixture({ data }: { data: Dataset }) {
  const copy = by(data, {
    demo: {
      label: "Password",
      value: "correct horse",
      shown: "correct horse battery staple",
      description: "At least 12 characters.",
      error: "",
      placeholder: "Your password",
      show: "Show",
      hide: "Hide",
    },
    worst: {
      label: "Neues Passwort für das Administratorkonto des Arbeitsbereichs",
      value: generatedPassword,
      shown: recoveryPhrase,
      description:
        "Mindestens 12 Zeichen. Verwenden Sie kein Passwort, das Sie schon für bartholomew.fitzgerald@northwind-industries-holdings.example.com nutzen.",
      error:
        "Dieses Passwort ist in einem bekannten Datenleck aufgetaucht. Wählen Sie ein anderes.",
      placeholder: "Geben Sie Ihr aktuelles Passwort ein",
      show: "Passwort anzeigen",
      hide: "Passwort verbergen",
    },
    empty: {
      label: "",
      value: "",
      shown: "",
      description: "",
      error: "",
      placeholder: "",
      show: "",
      hide: "",
    },
    one: {
      label: "PIN",
      value: "a",
      shown: "a",
      description: "",
      error: "!",
      placeholder: "",
      show: "Show",
      hide: "Hide",
    },
    huge: {
      // 1,024 characters, a common maximum.
      label: "Password",
      value: generatedPassword.repeat(8),
      shown: generatedPassword.repeat(8),
      description: "",
      error: Array.from(
        { length: 6 },
        () => "Use at least 12 characters."
      ).join(" "),
      placeholder: "Your password",
      show: "Show",
      hide: "Hide",
    },
  })
  return (
    <Widths>
      {() => (
        <>
          <Field invalid={copy.error ? true : undefined}>
            <FieldLabel>{copy.label}</FieldLabel>
            <PasswordInput
              defaultValue={copy.value}
              autoComplete="new-password"
            />
            {copy.description ? (
              <FieldDescription>{copy.description}</FieldDescription>
            ) : null}
            <FieldError>{copy.error}</FieldError>
          </Field>
          <Field>
            <FieldLabel>Recovery phrase</FieldLabel>
            <PasswordInput
              defaultValue={copy.shown}
              defaultVisible
              autoComplete="off"
            />
          </Field>
          <Field>
            <FieldLabel>Current password</FieldLabel>
            <PasswordInput autoComplete="current-password">
              <PasswordInputControl placeholder={copy.placeholder} />
              {copy.show ? (
                <PasswordInputToggle className="w-auto">
                  {(state) => (
                    <span className="px-2 text-xs">
                      {state.visible ? copy.hide : copy.show}
                    </span>
                  )}
                </PasswordInputToggle>
              ) : (
                <PasswordInputToggle />
              )}
            </PasswordInput>
          </Field>
          <Field disabled>
            <FieldLabel>Disabled</FieldLabel>
            <PasswordInput defaultValue={copy.value} />
          </Field>
          <Field>
            <FieldLabel>Read only</FieldLabel>
            <PasswordInput defaultValue={copy.value} readOnly />
          </Field>
          {data === "worst" ? (
            <Field>
              <FieldLabel>كلمة المرور</FieldLabel>
              <PasswordInput defaultValue="كلمة-السر-2026" defaultVisible />
            </Field>
          ) : null}
        </>
      )}
    </Widths>
  )
}

/* ------------------------------------------------------------------------ */
/* File Input                                                               */
/* ------------------------------------------------------------------------ */

const fileNames = {
  demo: ["brand-guidelines.pdf", "cover.png"],
  worst: [
    "Q3 Board Deck — FINAL (revised) v12 [approved by legal].pdf",
    "Q3 Board Deck — FINAL (revised) v13 [approved by legal].pdf",
    "IMG_20250914_183022_HDR_portrait_edited_edited.HEIC",
    "a.txt",
    "北京分公司2025年第三季度财务报告最终版本.xlsx",
    "تقرير الربع الثالث 2026 - النسخة النهائية.pdf",
    "backup-northwind-industries-holdings-2026-12-31.tar.gz",
    "README",
    ".env.example",
  ],
  empty: [],
  one: ["a.pdf"],
  huge: Array.from(
    { length: 120 },
    (_, index) => `IMG_20250914_${String(183022 + index)}_HDR.HEIC`
  ),
} satisfies Record<Dataset, string[]>

/** A 1.3 MB deck first, an empty text file and a 4.5 GB backup. */
function stressFile(name: string, index: number) {
  const bytes = name === "a.txt" ? 0 : index === 0 ? 1_284_000 : 2_048
  const file = new File([new Uint8Array(bytes)], name)
  // Reports the backup's size without allocating 4.5 GB.
  if (name.endsWith(".tar.gz")) {
    Object.defineProperty(file, "size", { value: 4_831_838_208 })
  }
  return file
}

function FileInputFixture({ data }: { data: Dataset }) {
  const files = React.useMemo(() => fileNames[data].map(stressFile), [data])
  return (
    <Widths>
      {() => (
        <>
          <Field>
            <FieldLabel>Attachments</FieldLabel>
            <FileInput key={data} multiple defaultValue={files} />
          </Field>
          <Field>
            <FieldLabel>Contract</FieldLabel>
            <FileInput key={data} defaultValue={files.slice(0, 1)} />
          </Field>
        </>
      )}
    </Widths>
  )
}

/* ------------------------------------------------------------------------ */
/* Dates, color, slider                                                     */
/* ------------------------------------------------------------------------ */

function DatesFixture({ data }: { data: Dataset }) {
  const date = data === "empty" ? null : "2026-12-31"
  // Arabic digits and a right-to-left order, then an hour cycle that puts the period first.
  const locale = by(data, {
    demo: "en-US",
    worst: "ar-EG",
    empty: "de-DE",
    one: "ja-JP",
    huge: "ko-KR",
  })
  return (
    <>
      <DatesRow date={date} />
      <Widths>
        {() => (
          <>
            <Field>
              <FieldLabel>Due date ({locale})</FieldLabel>
              <DatePicker
                today="2026-12-06"
                defaultValue={date}
                locale={locale}
              />
            </Field>
            <Field>
              <FieldLabel>Starts ({locale})</FieldLabel>
              <DateInput
                defaultValue={date && `${date}T23:59`}
                granularity="minute"
                locale={locale}
              />
            </Field>
            <Field>
              <FieldLabel>Opens at ({locale})</FieldLabel>
              <TimeInput
                defaultValue={date && "23:59:59"}
                granularity="second"
                locale={locale}
              />
            </Field>
            <Field invalid>
              <FieldLabel>Check-out</FieldLabel>
              <DateInput defaultValue={date} min="2027-01-01" />
              <FieldError>
                Choose a date on or after January 1, 2027.
              </FieldError>
            </Field>
            <Field disabled>
              <FieldLabel>Created</FieldLabel>
              <DatePicker today="2026-12-06" defaultValue={date} />
            </Field>
          </>
        )}
      </Widths>
    </>
  )
}

function DatesRow({ date }: { date: string | null }) {
  return (
    <Widths>
      {() => (
        <>
          <Field>
            <FieldLabel>Due date</FieldLabel>
            <DatePicker today="2026-12-06" defaultValue={date} />
          </Field>
          <Field>
            <FieldLabel>Stay</FieldLabel>
            <DatePicker
              mode="range"
              today="2026-12-06"
              defaultValue={date ? ["2026-12-31", "2027-09-28"] : null}
            />
          </Field>
          <Field>
            <FieldLabel>Birthday</FieldLabel>
            <DateInput defaultValue={date} locale="de-DE" />
          </Field>
          <Field>
            <FieldLabel>Opens at</FieldLabel>
            <TimeInput
              defaultValue={date && "23:59"}
              granularity="second"
              hourCycle={12}
            />
          </Field>
        </>
      )}
    </Widths>
  )
}

function CalendarFixture({ data }: { data: Dataset }) {
  return (
    <div className="flex flex-wrap gap-8">
      <Calendar
        today="2026-12-06"
        defaultValue={data === "empty" ? null : "2026-12-31"}
      />
      <div className="w-64">
        <Calendar today="2026-12-06" months={data === "worst" ? 2 : 1} />
      </div>
      <Calendar
        today="2026-12-06"
        defaultValue={data === "empty" ? null : "2027-09-28"}
        locale={by(data, {
          demo: "en-US",
          worst: "ar-EG",
          empty: "de-DE",
          one: "ja-JP",
          huge: "de-DE",
        })}
        months={2}
      />
    </div>
  )
}

function ColorSliderFixture({ data }: { data: Dataset }) {
  const value = by(data, {
    demo: 40,
    worst: 1284000,
    empty: 0,
    one: 1,
    huge: 999999999,
  })
  // OKLCH writes the longest values. Empty is clear white; huge is past sRGB.
  const color = by(data, {
    demo: "oklch(0.62 0.19 259)",
    worst: "oklch(0.6847 0.1479 237.32 / 0.35)",
    empty: "oklch(1 0 0 / 0)",
    one: "oklch(0 0 0)",
    huge: "oklch(0.9999 0.3701 359.99 / 0.999)",
  })
  const range = by(data, {
    demo: [20, 80],
    worst: [1284000, 9999999.99],
    empty: [0, 0],
    one: [0, 1],
    huge: [-9999999999999.99, 9999999999999.99],
  })
  return (
    <Widths>
      {(width) => (
        <>
          <ColorPicker defaultValue="#4f46e5" />
          <Slider
            id={`stress-slider-${width}`}
            defaultValue={value}
            max={Math.max(value * 2, 100)}
          >
            <div className="flex items-center justify-between gap-4">
              <Label htmlFor={`stress-slider-${width}`}>
                Monatliches Anfragelimit pro Arbeitsbereich
              </Label>
              <SliderValue />
            </div>
          </Slider>
          <Slider
            id={`stress-range-${width}`}
            defaultValue={range}
            min={Math.min(range[0], 0)}
            max={Math.max(range[1], 100)}
            format={{ style: "currency", currency: "EUR" }}
            locale="de-DE"
          >
            <div className="flex items-center justify-between gap-4">
              <Label htmlFor={`stress-range-${width}`}>
                Preisspanne pro Arbeitsbereich und Monat
              </Label>
              <SliderValue />
            </div>
          </Slider>
          <ColorPicker aria-label="Accent" space="oklch" defaultValue={color}>
            <ColorPickerArea>
              <ColorPickerAreaCanvas />
              <ColorPickerAreaThumb />
            </ColorPickerArea>
            <ColorPickerSlider channel="hue" />
            <ColorPickerSlider channel="alpha" />
            <div className="flex gap-2">
              <ColorPickerSwatch />
              <ColorPickerInput aria-label="OKLCH" />
            </div>
            <div className="grid grid-cols-4 gap-2">
              <ColorPickerChannelInput channel="lightness" />
              <ColorPickerChannelInput channel="chroma" />
              <ColorPickerChannelInput channel="hue" />
              <ColorPickerChannelInput channel="alpha" />
            </div>
          </ColorPicker>
          <ColorPicker
            aria-label="Background"
            space="oklch"
            defaultValue={color}
          >
            <Popover>
              <PopoverTrigger
                data-stress-open=""
                render={<Button variant="outline" />}
              >
                <ColorPickerSwatch size="sm" />
                <span className="font-mono">{color}</span>
              </PopoverTrigger>
              <PopoverContent className="w-64">
                <div className="flex flex-col gap-3">
                  <ColorPickerArea>
                    <ColorPickerAreaCanvas />
                    <ColorPickerAreaThumb />
                  </ColorPickerArea>
                  <ColorPickerSlider channel="hue" />
                  <ColorPickerInput aria-label="Background" />
                </div>
              </PopoverContent>
            </Popover>
          </ColorPicker>
        </>
      )}
    </Widths>
  )
}

/* ------------------------------------------------------------------------ */
/* Buttons                                                                  */
/* ------------------------------------------------------------------------ */

/** A press that never settles, so the button stays pending. */
const hold = () => new Promise<void>(() => undefined)

function ButtonFixture({ data }: { data: Dataset }) {
  const labels = by(data, {
    demo: {
      primary: "Save",
      secondary: "Cancel",
      copy: "Copy link",
      pending: "Saving…",
      link: "View invoice",
    },
    worst: {
      primary: "Änderungen speichern und fortfahren",
      secondary: "Abbrechen",
      copy: "Lien d’invitation copié dans le presse-papiers",
      pending: "Änderungen werden gespeichert…",
      link: "Rechnung INV-2026-001284 für Northwind Industries Holdings anzeigen",
    },
    empty: { primary: "OK", secondary: "", copy: "", pending: "…", link: "" },
    one: {
      primary: "Go",
      secondary: "No",
      copy: "Copy",
      pending: "…",
      link: "Go",
    },
    huge: {
      primary: "Einladungen an alle 1.284 Mitglieder erneut senden",
      secondary: "Abbrechen",
      copy: "Lien d’invitation copié dans le presse-papiers",
      pending: "Einladungen werden an 1.284 Mitglieder gesendet…",
      link: "Rechnung INV-2026-001284 für Northwind Industries Holdings anzeigen",
    },
  })
  return (
    <Widths>
      {() => (
        <>
          <div className="flex flex-wrap justify-end gap-2">
            {labels.secondary ? (
              <Button variant="outline">{labels.secondary}</Button>
            ) : null}
            <Button>{labels.primary}</Button>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="secondary">
              {labels.primary}
            </Button>
            <Button size="xs" variant="ghost">
              {labels.primary}
            </Button>
            <Button size="lg" variant="destructive">
              {labels.primary}
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            <CopyButton value="https://example.com/invite/9f8e7d6c">
              {labels.copy || undefined}
            </CopyButton>
            <CopyButton value="https://example.com/invite/9f8e7d6c" />
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline">
              <DownloadIcon data-icon="inline-start" aria-hidden="true" />
              {labels.primary}
            </Button>
            <Button data-stress-press="" variant="secondary" onClick={hold}>
              <span data-show="idle">{labels.primary}</span>
              <span data-show="pending">{labels.pending}</span>
            </Button>
            <Button data-stress-press="" onClick={hold} pendingAnnouncement="">
              <DownloadIcon
                data-show="idle"
                data-icon="inline-start"
                aria-hidden="true"
              />
              <LoaderCircleIcon
                data-show="pending"
                data-icon="inline-start"
                className="motion-safe:animate-spin motion-reduce:animate-pulse"
                aria-hidden="true"
              />
              {labels.primary}
            </Button>
            {labels.link ? (
              <Button variant="link" render={<a href="#invoice-2026-001284" />}>
                {labels.link}
              </Button>
            ) : null}
          </div>
        </>
      )}
    </Widths>
  )
}

/* ------------------------------------------------------------------------ */
/* Examples                                                                 */
/* ------------------------------------------------------------------------ */

function ExampleWidths({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-start gap-8">
      <div className="w-80 max-w-full">{children}</div>
      <div className="w-full max-w-md">{children}</div>
    </div>
  )
}

const people = {
  demo: [{ email: "lena@example.com", role: "member" }],
  worst: [
    {
      email: "bartholomew.fitzgerald@northwind-industries-holdings.example.com",
      role: "billing",
    },
    { email: "a@b.test", role: "member" },
    { email: "first.last+billing-notifications@example.com", role: "admin" },
  ],
  empty: [],
  one: [{ email: "a@b.test", role: "member" }],
  huge: Array.from({ length: 200 }, (_, index) => ({
    email: `member-${index + 1}@northwind-industries-holdings.example.com`,
    role: "member",
  })),
} satisfies Record<Dataset, { email: string; role: string }[]>

const worstRoles = [
  { value: "member", label: "Member" },
  { value: "admin", label: "Workspace administrator" },
  { value: "billing", label: "Billing administrator (read-only)" },
]

function InvitePeopleFixture({ data }: { data: Dataset }) {
  return (
    <ExampleWidths>
      <InvitePeople
        key={data}
        invites={people[data]}
        roles={data === "demo" ? undefined : worstRoles}
      />
    </ExampleWidths>
  )
}

function FilterListFixture({ data }: { data: Dataset }) {
  const projects = by(data, {
    demo: undefined,
    worst: [
      {
        name: "Northwind Industries Holdings — Customer Onboarding Redesign 2026",
        status: "Active",
      },
      { name: "Jo", status: "Paused" },
      {
        name: "customer-feedback-from-enterprise-onboarding",
        status: "Archived",
      },
      { name: "北京分公司财务系统迁移", status: "Active" },
    ],
    empty: [],
    one: [{ name: "Jo", status: "Active" }],
    huge: Array.from({ length: 1000 }, (_, index) => ({
      name: `Project ${(index + 1).toLocaleString("en-US")}`,
      status: ["Active", "Paused", "Archived"][index % 3],
    })),
  })
  return (
    <ExampleWidths>
      <FilterList key={data} projects={projects} />
    </ExampleWidths>
  )
}

function PlanPickerFixture({ data }: { data: Dataset }) {
  const plans = by(data, {
    demo: undefined,
    worst: [
      { value: "starter", label: "Starter", seats: "1 person", month: 0 },
      {
        value: "team",
        label: "Team (für wachsende Arbeitsbereiche)",
        seats: "Bis zu 10 Personen, danach 12 € pro weiterer Person und Monat",
        month: 1284,
      },
      {
        value: "business",
        label: "Enterprise",
        seats: "No limit",
        month: 123456,
      },
    ],
    empty: [],
    one: [{ value: "team", label: "Team", seats: "1 person", month: 1 }],
    huge: Array.from({ length: 12 }, (_, index) => ({
      value: index === 1 ? "team" : `plan-${index}`,
      label: `Plan ${index + 1}`,
      seats: `Up to ${(index + 1) * 10} people`,
      month: index * 12,
    })),
  })
  return (
    <ExampleWidths>
      <PlanPicker key={data} plans={plans} />
    </ExampleWidths>
  )
}

function NotificationSettingsFixture({ data }: { data: Dataset }) {
  const list = choices(data)
  return (
    <ExampleWidths>
      <NotificationSettings
        key={data}
        email={
          data === "demo"
            ? undefined
            : "bartholomew.fitzgerald@northwind-industries-holdings.example.com"
        }
        settings={
          data === "demo"
            ? undefined
            : list.map((item, index) => ({
                name: item.value,
                label: item.label,
                description: item.description,
                on: index === 0,
              }))
        }
      />
    </ExampleWidths>
  )
}

function UploadFixture({ data }: { data: Dataset }) {
  const uploads = fileNames[data].map((name, index) => ({
    id: -(index + 1),
    name,
    done: index === 0 ? 62 : 100,
  }))
  return (
    <ExampleWidths>
      <UploadFiles key={data} uploads={data === "demo" ? undefined : uploads} />
    </ExampleWidths>
  )
}

function ScheduleFixture({ data }: { data: Dataset }) {
  const times = by(data, {
    demo: undefined,
    worst: [
      "9:00 AM",
      "10:30 AM",
      "11:45 AM",
      "1:00 PM",
      "2:30 PM",
      "4:15 PM",
      "5:45 PM",
    ],
    empty: [],
    one: ["9 AM"],
    huge: Array.from({ length: 32 }, (_, index) => {
      const minutes = 8 * 60 + index * 15
      const hour = Math.floor(minutes / 60)
      return `${hour % 12 || 12}:${String(minutes % 60).padStart(2, "0")} ${hour < 12 ? "AM" : "PM"}`
    }),
  })
  return (
    <ExampleWidths>
      <Schedule key={data} times={times} />
    </ExampleWidths>
  )
}

function SignInFixture() {
  return (
    <ExampleWidths>
      <SignIn />
    </ExampleWidths>
  )
}

function VerifyCodeFixture({ data }: { data: Dataset }) {
  return (
    <ExampleWidths>
      <VerifyCode
        key={data}
        email={
          data === "demo"
            ? undefined
            : "bartholomew.fitzgerald@northwind-industries-holdings.example.com"
        }
      />
    </ExampleWidths>
  )
}

export const fixtures: StressFixture[] = [
  { name: "field", title: "Field and Label", Render: FieldFixture },
  { name: "input", title: "Input and Input Group", Render: InputFixture },
  { name: "textarea", title: "Textarea", Render: TextareaFixture },
  { name: "number-input", title: "Number Input", Render: NumberInputFixture },
  { name: "input-otp", title: "Input OTP", Render: InputOTPFixture },
  {
    name: "password-input",
    title: "Password Input",
    Render: PasswordInputFixture,
  },
  { name: "file-input", title: "File Input", Render: FileInputFixture },
  {
    name: "dates",
    title: "Date Picker, Date Input, Time Input",
    Render: DatesFixture,
  },
  { name: "calendar", title: "Calendar", Render: CalendarFixture },
  {
    name: "color-slider",
    title: "Color Picker and Slider",
    Render: ColorSliderFixture,
  },
  { name: "button", title: "Button and Copy Button", Render: ButtonFixture },
  {
    name: "example-invite-people",
    title: "Example: Invite people",
    Render: InvitePeopleFixture,
  },
  {
    name: "example-filter-list",
    title: "Example: Filter list",
    Render: FilterListFixture,
  },
  {
    name: "example-plan-picker",
    title: "Example: Plan picker",
    Render: PlanPickerFixture,
  },
  {
    name: "example-notification-settings",
    title: "Example: Notification settings",
    Render: NotificationSettingsFixture,
  },
  { name: "example-upload", title: "Example: Upload", Render: UploadFixture },
  {
    name: "example-schedule",
    title: "Example: Schedule",
    Render: ScheduleFixture,
  },
  { name: "example-sign-in", title: "Example: Sign in", Render: SignInFixture },
  {
    name: "example-verify-code",
    title: "Example: Verify code",
    Render: VerifyCodeFixture,
  },
]
