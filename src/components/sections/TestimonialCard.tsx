import type { Testimonial } from "@/content/testimonials";

export function TestimonialCard({ testimonial, locale }: { testimonial: Testimonial; locale: string }) {
  const quote = (locale === "fr" && testimonial.quote.fr) || testimonial.quote.en;
  const quoteLang = locale === "fr" && !testimonial.quote.fr ? "en" : undefined;
  const context = testimonial.context && ((locale === "fr" && testimonial.context.fr) || testimonial.context.en);
  return (
    <figure className="flex h-full flex-col gap-8 rounded-3xl border border-line bg-surface p-8 shadow-soft lg:p-10">
      <span aria-hidden className="font-display text-6xl leading-none text-pepper">
        &ldquo;
      </span>
      <blockquote lang={quoteLang} className="-mt-6 flex-1 font-display text-[1.35rem] leading-snug">
        {quote}
      </blockquote>
      <figcaption className="flex flex-col gap-1 border-t border-line pt-5">
        <span className="text-sm font-semibold">{testimonial.name}</span>
        {context && <span className="text-xs tracking-wide text-foreground-muted">{context}</span>}
      </figcaption>
    </figure>
  );
}
