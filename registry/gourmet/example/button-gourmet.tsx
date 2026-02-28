import { Plus } from "lucide-react"

import { Button } from "@/registry/default/annui/button"

export default function ButtonGourmet() {
  return (
    <Button
      variant="gourmet"
      className="rounded-[22px] px-8 py-7 text-2xl font-bold gap-3 h-auto shadow-[inset_0_1.5px_0_0_rgba(255,255,255,0.4),0_2px_0_1.5px_#EB6100,0_6px_12px_0_rgba(9,9,11,0.2),0_3px_6px_0_rgba(9,9,11,0.1)]"
    >
      <Plus className="w-8 h-8 stroke-3" /> Add view
    </Button>
  )
}
