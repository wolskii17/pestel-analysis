"use client"

import Link from "next/link"

export default function Nav() {
  return (
    <header className="w-full bg-primary">
      <nav className="mx-auto max-w-6xl px-6 py-5">
        <div className="flex items-center justify-between">
          {/* logo circle on the left */}
          <a href="#" aria-label="Home" className="block h-6 w-6 rounded-full bg-card shadow-sm ring-1 ring-black/5" />
          <div className="flex items-center gap-8">
            <Link
              href="#"
              className="text-sm font-medium text-foreground/90 hover:text-foreground"
              aria-label="Read our Blog"
            >
              Blog
            </Link>
            <Link
              href="#"
              className="text-sm font-medium text-foreground/90 hover:text-foreground"
              aria-label="View Pricing"
            >
              Pricing
            </Link>
            <Link
              href="#"
              className="text-sm font-medium text-foreground/90 hover:text-foreground"
              aria-label="Manage your Account"
            >
              Account
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}
