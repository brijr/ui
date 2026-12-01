import Link from "next/link"

import { LabPageFrame } from "@/components/lab/page-frame"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <LabPageFrame title="Page not found">
      <div className="py-8">
        <Button variant="outline" size="sm" render={<Link href="/" />}>
          Go to the overview
        </Button>
      </div>
    </LabPageFrame>
  )
}
