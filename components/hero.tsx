import Link from "next/link"

export function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
      <div className="space-y-6">
        <div>
          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-4 text-balance">
            Creative Developer & Designer
          </h1>
          <p className="text-xl text-foreground/70 max-w-2xl text-balance">
            I craft beautiful, accessible digital experiences that blend thoughtful design with robust engineering.
            Specializing in modern web technologies and user-centered design.
          </p>
        </div>

        <div className="flex gap-4 pt-8">
          <Link
            href="projects"
            className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition font-medium">
            View My Work
          </Link>
          <Link
            href="contact"
            className="px-8 py-3 border border-border text-foreground rounded-lg hover:bg-muted transition font-medium">
            Get in Touch
          </Link>

        </div>
      </div>
    </section>
  )
}
