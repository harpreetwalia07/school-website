import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <section className="border-b border-border bg-secondary">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
          <div className="grid gap-6 md:grid-cols-2 md:items-center">
            <div>
              <h1 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">About Greenwood High</h1>
              <p className="mt-3 text-pretty text-muted-foreground md:text-lg">
                For over 50 years, Greenwood High has nurtured curiosity, courage, and character. Our community of
                students, families, and educators work together to inspire a lifelong love of learning.
              </p>
              <div className="mt-6">
                <Link href="/#contact">
                  <Button className="bg-primary text-primary-foreground hover:opacity-90">Contact Admissions</Button>
                </Link>
              </div>
            </div>
            <div className="rounded-lg border border-border bg-card p-2">
              <img
                src="/images/campus-2.jpg"
                alt="Main building of Greenwood High with students nearby"
                className="h-64 w-full rounded-md object-cover md:h-72"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Our Mission</h2>
            <p className="mt-2 text-muted-foreground">
              We empower students to think critically, act with integrity, and contribute meaningfully to their
              communities.
            </p>
            <p className="mt-4 text-muted-foreground">
              Through rigorous academics, inclusive programs, and a caring culture, we prepare learners for a rapidly
              changing world.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Our Values</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
              <li>Curiosity and a growth mindset</li>
              <li>Respect, empathy, and inclusion</li>
              <li>Collaboration and community engagement</li>
              <li>Excellence with balance and well-being</li>
            </ul>
          </div>
        </div>
      </section>

      {/* At a Glance */}
      <section className="border-t border-border bg-secondary">
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
          <h2 className="text-2xl font-semibold tracking-tight">Greenwood at a Glance</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-3xl font-semibold">1,200+</p>
              <p className="text-muted-foreground">Students</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-3xl font-semibold">14:1</p>
              <p className="text-muted-foreground">Student–Teacher Ratio</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-3xl font-semibold">50+</p>
              <p className="text-muted-foreground">Clubs & Activities</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <p className="text-3xl font-semibold">100%</p>
              <p className="text-muted-foreground">College Counseling</p>
            </div>
          </div>
          <div className="mt-8">
            <Link href="/#contact" className="hover:underline underline-offset-4">
              Learn about admissions and tours
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
