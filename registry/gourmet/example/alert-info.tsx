import { Info } from "lucide-react"

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/registry/default/annui/alert"

export default function AlertInfo() {
  return (
    <Alert variant="info">
      <Info className="h-4 w-4" />
      <AlertTitle>Info</AlertTitle>
      <AlertDescription>
        A new software update is available. See what&apos;s new in version 2.0.
      </AlertDescription>
    </Alert>
  )
}
