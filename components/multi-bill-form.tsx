"use client"

import type React from "react"

import { useMemo, useState } from "react"
import { PDFDocument, StandardFonts, rgb, PDFPage } from "pdf-lib"
import Link from "next/link"
import { Trash2 } from "lucide-react"

const SERVICES = [
  "Plumbing",
  "Electrical",
  "House Cleaning",
  "Pest Control",
  "AC Service",
  "Painting",
  "Other",
] as const

type Row = {
  id: string
  service: (typeof SERVICES)[number]
  customLabel?: string
  amount: number
}

export default function MultiBillForm() {
  const [rows, setRows] = useState<Row[]>([{ id: crypto.randomUUID(), service: "Plumbing", amount: 0 }])
  const [loading, setLoading] = useState(false)

  const today = useMemo(() => new Date(), [])
  const dateStr = useMemo(() => today.toISOString().slice(0, 10), [today])
  const invoiceNumber = useMemo(() => {
    const y = today.getFullYear()
    const m = String(today.getMonth() + 1).padStart(2, "0")
    const d = String(today.getDate()).padStart(2, "0")
    return `INV-${y}${m}${d}-${Math.floor(1000 + Math.random() * 9000)}`
  }, [today])

  const total = rows.reduce((sum, r) => sum + (Number(r.amount) || 0), 0)

  function addRow() {
    setRows((prev) => [...prev, { id: crypto.randomUUID(), service: "Plumbing", amount: 0 }])
  }

  function removeRow(id: string) {
    setRows((prev) => prev.filter((r) => r.id !== id))
  }

  function patchRow(id: string, patch: Partial<Row>) {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)))
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!rows.length || rows.every((r) => !r.amount || r.amount <= 0)) {
      alert("Please add at least one service with a valid amount.")
      return
    }
    try {
      setLoading(true)
      const pdfBytes = await generatePdf({
        invoiceNumber,
        date: dateStr,
        lines: rows.map((r) => ({
          label: r.service === "Other" ? r.customLabel?.trim() || "Custom Service" : r.service,
          amount: Number(r.amount) || 0,
        })),
        total,
      })
      
      // use ArrayBuffer to satisfy Blob
      const blob = new Blob([pdfBytes.buffer as ArrayBuffer], { type: "application/pdf" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `Servify-Bill-${invoiceNumber}.pdf`
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      {/* Bill Meta */}
      <section className="grid gap-3 md:grid-cols-3">
        <div className="grid gap-1">
          <label className="text-sm font-medium">Invoice No.</label>
          <input value={invoiceNumber} readOnly className="rounded-md border bg-muted px-3 py-2" />
        </div>
        <div className="grid gap-1">
          <label className="text-sm font-medium">Date</label>
          <input value={dateStr} readOnly className="rounded-md border bg-muted px-3 py-2" />
        </div>
        <div className="grid gap-1">
          <label className="text-sm font-medium">Coverage</label>
          <input
            value="Pimpri Chinchwad and Pune"
            readOnly
            className="rounded-md border bg-muted px-3 py-2"
          />
        </div>
      </section>

      {/* Services */}
      <section className="grid gap-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold">Services</h2>
          <button type="button" onClick={addRow} className="rounded-md bg-primary px-3 py-1.5 text-primary-foreground">
            Add service
          </button>
        </div>

        <div className="grid gap-3">
          {rows.map((row) => {
            const isCustom = row.service === "Other"
            return (
              <div key={row.id} className="grid gap-2 rounded-md border p-3 md:grid-cols-12">
                <select
                  aria-label="Service"
                  className="md:col-span-5 rounded-md border bg-background px-3 py-2"
                  value={row.service}
                  onChange={(e) => patchRow(row.id, { service: e.target.value as Row["service"], customLabel: "" })}
                >
                  {SERVICES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>

                {isCustom ? (
                  <input
                    aria-label="Custom service label"
                    placeholder="Enter custom service"
                    className="md:col-span-4 rounded-md border bg-background px-3 py-2"
                    value={row.customLabel ?? ""}
                    onChange={(e) => patchRow(row.id, { customLabel: e.target.value })}
                  />
                ) : (
                  <div className="md:col-span-4 hidden md:block" />
                )}

                <input
                  aria-label="Amount"
                  type="number"
                  min={0}
                  placeholder="Amount (Rs)"
                  className="md:col-span-2 rounded-md border bg-background px-3 py-2"
                  value={row.amount}
                  onChange={(e) => patchRow(row.id, { amount: Number(e.target.value) })}
                  required
                />

                <button
                  type="button"
                  onClick={() => removeRow(row.id)}
                  className="md:col-span-1 rounded-md border px-3 py-2 text-destructive"
                  title="Remove service"
                  aria-label="Remove service"
                >
                  <Trash2/>
                </button>
              </div>
            )
          })}
        </div>
      </section>

      {/* Summary */}
      <div className="flex items-center justify-between rounded-md bg-muted px-3 py-2 text-sm">
        <span className="text-muted-foreground">Total</span>
        <span className="font-medium">Rs {Number(total || 0).toFixed(2)}</span>
      </div>

      <div className="flex items-center gap-3">
        <button type="submit" disabled={loading} className="rounded-md bg-primary px-4 py-2 text-primary-foreground">
          {loading ? "Generating..." : "Generate PDF"}
        </button>
       <div>
        <Link href="/" className="text-sm underline">
          Back to home
        </Link>
       </div>
      </div>
    </form>
  )
}

async function generatePdf({
  invoiceNumber,
  date,
  lines,
  total,
}: {
  invoiceNumber: string
  date: string
  lines: { label: string; amount: number }[]
  total: number
}): Promise<Uint8Array> {
  const doc = await PDFDocument.create()
  const page = doc.addPage([595.28, 841.89]) // A4
  const { width, height } = page.getSize()
  const margin = 40
  const contentWidth = width - margin * 2

  const helv = await doc.embedFont(StandardFonts.Helvetica)
  const helvB = await doc.embedFont(StandardFonts.HelveticaBold)

  let y = height - margin

  // Header
  page.drawText("SERVIFY HOME SERVICES", {
    x: margin,
    y,
    size: 18,
    font: helvB,
    color: rgb(0.06, 0.56, 0.56),
  })
  y -= 18
  page.drawText("Pimpri Chinchwad and Pune", {
    x: margin,
    y,
    size: 10,
    font: helv,
    color: rgb(0.35, 0.35, 0.35),
  })
  y -= 22

  // Meta
  page.drawText(`Invoice No: ${invoiceNumber}`, { x: margin, y, size: 11, font: helvB })
  page.drawText(`Date: ${date}`, { x: margin + 560, y, size: 11, font: helvB })
  y -= 22

  // Separator
  drawSeparator(page, margin, y, contentWidth)
  y -= 20

  // Table headers
  page.drawText("Service", { x: margin, y, size: 11, font: helvB })
  page.drawText("Amount (Rs)", { x: margin + 360, y, size: 11, font: helvB })
  y -= 18

  // Lines
  lines.forEach((ln) => {
    page.drawText(ln.label, { x: margin, y, size: 11, font: helv })
    page.drawText(formatMoney(ln.amount), { x: margin + 360, y, size: 11, font: helv })
    y -= 18
  })

  // Separator
  y -= 6
  drawSeparator(page, margin, y, contentWidth)
  y -= 16

  // Total
  page.drawText("Total", { x: margin + 360, y, size: 12, font: helvB })
  page.drawText(formatMoney(total), { x: margin + 440, y, size: 12, font: helvB, color: rgb(0, 0.4, 0.4) })
  y -= 28

  // Footer
  drawSeparator(page, margin, margin + 40, contentWidth)
  page.drawText("Thank you for choosing Servify Home Services.", {
    x: margin,
    y: margin + 24,
    size: 10,
    font: helv,
    color: rgb(0.2, 0.2, 0.2),
  })
  page.drawText("Phone: +91 90227 47415 | Servify Home Services — PCMC & Pune", {
    x: margin,
    y: margin + 10,
    size: 9,
    font: helv,
    color: rgb(0.35, 0.35, 0.35),
  })

  return doc.save()
}

function drawSeparator(page: PDFPage, x: number, y: number, w: number) {
  page.drawRectangle({ x, y, width: w, height: 0.6, color: rgb(0.85, 0.85, 0.85) })
}

function formatMoney(n: number) {
  return `Rs ${Number(n || 0).toFixed(2)}`
}
