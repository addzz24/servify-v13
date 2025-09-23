import { Suspense } from "react"
import MultiBillForm from "@/components/multi-bill-form"

export const metadata = {
  title: "Bill Generator | Servify Home Services",
  description:
    "Generate a professional multi-service PDF bill in your browser. Select multiple services and amounts. No API, instant download.",
}

export default function BillGeneratorPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground text-balance">
          Bill Generator
        </h1>
        <p className="text-sm text-muted-foreground">
          Add multiple services with amounts and download a professional bill instantly.
        </p>
      </header>

      <Suspense fallback={<div className="text-sm text-muted-foreground">Loading form...</div>}>
        <MultiBillForm />
      </Suspense>
    </main>
  )
}
