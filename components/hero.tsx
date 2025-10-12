"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function Hero() {
  const [desc, setDesc] = useState("")
  const [files, setFiles] = useState<File[]>([])

  return (
    <section className="relative bg-primary text-foreground">
      <div className="mx-auto flex min-h-[70vh] max-w-6xl items-center justify-center px-6 py-12">
        <div className="relative mx-auto grid place-items-center rounded-full bg-card shadow-[0_12px_0_0_rgba(0,0,0,0.1)] ring-1 ring-black/5 aspect-square w-[min(92vw,560px)] p-6 md:p-10">
          <div className="mx-auto max-w-md text-center">
            <p className="text-balance text-sm font-medium text-muted-foreground">{"Let's help you ship your"}</p>
            <h1 className="mt-1 text-pretty text-5xl font-extrabold leading-tight md:text-6xl">Product.</h1>

            {/* Input box */}
            <div className="relative mt-6">
              <textarea
                aria-label="Product description"
                placeholder="Provide a description about your product."
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                className="resize-none rounded-xl border border-input bg-background px-5 py-4 text-base leading-6 text-foreground shadow-[0_6px_0_0_rgba(0,0,0,0.15)] outline-none focus:ring-2 focus:ring-ring h-[125px] w-[400px]"
              />
              <input
                id="file-upload"
                type="file"
                multiple
                onChange={(e) => setFiles(Array.from(e.target.files || []))}
                className="sr-only"
              />
              <label
                htmlFor="file-upload"
                className="absolute bottom-3 right-3 cursor-pointer select-none rounded-full border border-input bg-secondary px-3 py-1 text-xs text-foreground/80 shadow-sm"
              >
                {files.length ? `files (${files.length})` : "files"}
              </label>
            </div>

            <div className="mt-6">
              <Button variant="secondary" className="rounded-xl" disabled={!desc.trim()}>
                Analyze
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
