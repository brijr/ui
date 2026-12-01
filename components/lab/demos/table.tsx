import { MoreHorizontalIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { Case, Demo } from "../demo"

const invoices = [
  { id: "INV-001", status: "Paid", method: "Credit card", total: "$250.00" },
  { id: "INV-002", status: "Pending", method: "PayPal", total: "$1,150.00" },
  { id: "INV-003", status: "Unpaid", method: "Bank transfer", total: "$35.50" },
  { id: "INV-004", status: "Paid", method: "Credit card", total: "$12,450.00" },
]

const statusVariant = {
  Paid: "secondary",
  Pending: "outline",
  Unpaid: "destructive",
} as const

const regions = [
  "us-east-1",
  "us-west-2",
  "eu-west-1",
  "eu-central-1",
  "ap-southeast-1",
  "ap-northeast-1",
  "sa-east-1",
]

export default function TableDemo() {
  return (
    <>
      <Demo
        title="All parts"
        note="Header, body, footer and caption. Hover a row; INV-002 has data-state=selected."
        layout="stack"
      >
        <Case label="TableCaption · TableFooter" className="w-full">
          <Table>
            <TableCaption>Invoices for March 2026.</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Method</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow
                  key={invoice.id}
                  data-state={invoice.id === "INV-002" ? "selected" : undefined}
                >
                  <TableCell>
                    <span className="font-medium">{invoice.id}</span>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        statusVariant[
                          invoice.status as keyof typeof statusVariant
                        ]
                      }
                    >
                      {invoice.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{invoice.method}</TableCell>
                  <TableCell className="text-right">
                    <span className="tabular-nums">{invoice.total}</span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell colSpan={3}>Total</TableCell>
                <TableCell className="text-right">
                  <span className="tabular-nums">$13,885.50</span>
                </TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </Case>
      </Demo>

      <Demo
        title="Selection"
        note="Checkbox column with selected rows. Checking a row here does not select it."
        layout="stack"
      >
        <Case label='data-state="selected"' className="w-full">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>
                  <Checkbox
                    aria-label="Select all"
                    defaultChecked="indeterminate"
                  />
                </TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                ["Ada Lovelace", "ada@example.com", "Owner", true],
                ["Grace Hopper", "grace@example.com", "Admin", true],
                ["Linus Torvalds", "linus@example.com", "Member", false],
              ].map(([name, email, role, selected]) => (
                <TableRow
                  key={String(name)}
                  data-state={selected ? "selected" : undefined}
                >
                  <TableCell>
                    <Checkbox
                      aria-label={`Select ${name}`}
                      defaultChecked={Boolean(selected)}
                    />
                  </TableCell>
                  <TableCell>
                    <span className="font-medium">{name}</span>
                  </TableCell>
                  <TableCell>{email}</TableCell>
                  <TableCell>{role}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`Actions for ${name}`}
                    >
                      <MoreHorizontalIcon />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Case>
      </Demo>

      <Demo
        title="Numeric"
        note="Right-aligned numeric columns with tabular-nums."
        layout="stack"
      >
        <Case label="text-right · tabular-nums" className="w-full max-w-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Region</TableHead>
                <TableHead className="text-right">Requests</TableHead>
                <TableHead className="text-right">p95 (ms)</TableHead>
                <TableHead className="text-right">Errors</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                ["us-east-1", "1,204,881", "112", "0.02%"],
                ["eu-west-1", "88,410", "97", "0.10%"],
                ["ap-south-1", "7,002", "1,480", "4.31%"],
              ].map(([region, requests, p95, errors]) => (
                <TableRow key={region}>
                  <TableCell>{region}</TableCell>
                  <TableCell className="text-right">
                    <span className="tabular-nums">{requests}</span>
                  </TableCell>
                  <TableCell className="text-right">
                    <span className="tabular-nums">{p95}</span>
                  </TableCell>
                  <TableCell className="text-right">
                    <span className="tabular-nums">{errors}</span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Case>
      </Demo>

      <Demo
        title="Overflow"
        note="A wide table in a max-w-lg container scrolls horizontally inside the table container."
        layout="stack"
      >
        <Case label="wide · overflow-x-auto" className="w-full max-w-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Service</TableHead>
                {regions.map((region) => (
                  <TableHead key={region} className="text-right">
                    {region}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {["api", "web", "worker"].map((service, row) => (
                <TableRow key={service}>
                  <TableCell>
                    <span className="font-medium">{service}</span>
                  </TableCell>
                  {regions.map((region, col) => (
                    <TableCell key={region} className="text-right">
                      <span className="tabular-nums">
                        {((row + 1) * (col + 3) * 37) % 1000}
                      </span>
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Case>
        <Case
          label="long cell text · whitespace-nowrap"
          className="w-full max-w-lg"
        >
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Event</TableHead>
                <TableHead className="text-right">Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>
                  Deployment of commit 4f9a2c1 to production failed health
                  checks and was rolled back automatically
                </TableCell>
                <TableCell className="text-right">
                  <span className="tabular-nums">09:41</span>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Case>
      </Demo>

      <Demo title="Empty" layout="stack">
        <Case label="no rows" className="w-full max-w-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell colSpan={3} className="h-24 text-center">
                  <span className="text-muted-foreground">
                    No invoices yet.
                  </span>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Case>
        <Case label="header only" className="w-full max-w-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody />
          </Table>
        </Case>
      </Demo>

      <Demo
        title="Render"
        layout="stack"
        note="Every part takes render. Here the first cell of each row is a row header."
      >
        <Case
          label='TableCell render={<th scope="row" />}'
          className="w-full max-w-lg"
        >
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.slice(0, 3).map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell render={<th scope="row" />} className="text-left">
                    {invoice.id}
                  </TableCell>
                  <TableCell>{invoice.status}</TableCell>
                  <TableCell className="text-right">{invoice.total}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Case>
      </Demo>
    </>
  )
}
