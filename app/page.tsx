import { Gallery } from "@/components/gallery"
import { ContactForm } from "@/components/contact-form"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <main>
      <section className="border-b border-border bg-secondary">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
          <div className="grid gap-6 md:grid-cols-2 md:items-center">
            <div>
              <h1 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
                Welcome to Greenwood High
              </h1>
              <p className="mt-3 text-pretty text-muted-foreground md:text-lg">
                A place where curiosity thrives, character grows, and community matters.
              </p>
              <div className="mt-6">
                <a href="#contact">
                  <Button className="bg-primary text-primary-foreground hover:opacity-90">Get in touch</Button>
                </a>
              </div>
            </div>
            <div className="rounded-lg border border-border bg-card p-2">
              <img
                src="/images/campus-1.jpg"
                alt="Students walking across the main campus courtyard"
                className="h-64 w-full rounded-md object-cover md:h-72"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <h2 className="text-2xl font-semibold tracking-tight">Campus Life</h2>
        <p className="mt-2 text-muted-foreground">
          Explore our vibrant campus, modern facilities, and supportive learning environment.
        </p>
        <div className="mt-6">
          <Gallery
            images={[
              { src: "/images/campus-1.jpg", alt: "Campus courtyard with students" },
              { src: "/images/campus-2.jpg", alt: "Modern school library interior" },
              { src: "/images/campus-3.jpg", alt: "Science lab with equipment" },
            ]}
          />
        </div>
      </section>

      <section id="contact" className="border-t border-border bg-secondary">
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
          <h2 className="text-2xl font-semibold tracking-tight">Contact Us</h2>
          <p className="mt-2 text-muted-foreground">
            Have questions? Send us a message and our admissions team will reach out.
          </p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  )
}
