"use client"

import Link from "next/link"
import { Instagram, Linkedin, Twitter } from "lucide-react"

export default function SiteFooter() {
  return (
    <footer className="bg-primary text-foreground">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-14 md:grid-cols-3">
        {/* Left content */}
        <div className="md:col-span-2">
          <h2 className="text-2xl font-semibold">Insights.</h2>
          {/* Ensure footer copy is black (use text-foreground token) */}
          <p className="mt-2 max-w-xl text-sm leading-6 text-foreground">
            Providing detailed PESTEL & pricing analysis for your products.
          </p>

          <div className="mt-8 flex items-center gap-6">
            <Link href="#" aria-label="Instagram" className="rounded-md p-1.5 hover:bg-foreground/10">
              <Instagram className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link href="#" aria-label="LinkedIn" className="rounded-md p-1.5 hover:bg-foreground/10">
              <Linkedin className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link href="#" aria-label="X (Twitter)" className="rounded-md p-1.5 hover:bg-foreground/10">
              <Twitter className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right column */}
        <div className="justify-self-start md:justify-self-end">
          <h3 className="text-sm font-semibold">Support</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link href="#" className="hover:underline">
                Contact
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:underline">
                Support
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:underline">
                Legal
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
