import { testimonials, trustedLogos } from "@/lib/content/home";

export function SocialProof() {
  return (
    <section className="bg-gray-50 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-center text-sm font-medium text-muted-foreground">
          Trusted by thousands of innovative companies
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {trustedLogos.map((logo) => (
            <span
              key={logo}
              className="text-sm font-semibold tracking-wide text-foreground/30"
            >
              {logo}
            </span>
          ))}
        </div>
        <blockquote className="mx-auto mt-16 max-w-2xl text-center">
          <p className="text-xl font-medium leading-relaxed text-foreground">
            &ldquo;{testimonials[0].quote}&rdquo;
          </p>
          <footer className="mt-6">
            <p className="text-sm font-semibold">{testimonials[0].author}</p>
            <p className="text-sm text-muted-foreground">
              {testimonials[0].role}
            </p>
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
