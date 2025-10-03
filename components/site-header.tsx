import Link from "next/link"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-3" aria-label="Greenwood High - Home">
          <img src="/images/logo.jpg" alt="Greenwood High logo" className="h-9 w-auto" />
          <span className="text-sm font-medium tracking-wide">Greenwood High</span>
        </Link>
        <nav aria-label="Main navigation">
          <ul className="flex items-center gap-6 text-sm">
            <li>
              <Link href="/" className="hover:underline underline-offset-4">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:underline underline-offset-4">
                About
              </Link>
            </li>
            <li>
              <a href="/#contact" className="hover:underline underline-offset-4">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
