import SectionHeading from "./ui/SectionHeading";
import FadeIn from "./ui/FadeIn";
import { testimonialsData } from "../data/testimonials";

export default function Testimonials() {
  return (
    <section id={testimonialsData.sectionId} className="py-12 sm:py-16">
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <SectionHeading
          eyebrow={testimonialsData.eyebrow}
          title={testimonialsData.title}
          subtitle={testimonialsData.subtitle}
        />

        <div className="grid gap-5 md:grid-cols-3">
          {testimonialsData.testimonials.map((testimonial, index) => (
            <FadeIn key={testimonial.name} delay={index * 0.05} className="h-full">
              <figure className="flex h-full flex-col rounded-3xl border border-line bg-surface p-6 shadow-card">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.avatarAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-16 w-16 rounded-full object-cover"
                />
                <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-muted">
                  <p>“{testimonial.quote}”</p>
                </blockquote>
                <figcaption className="mt-5">
                  <p className="font-display text-base font-semibold text-ink">{testimonial.name}</p>
                  <p className="mt-1 text-sm text-muted">{testimonial.role}</p>
                </figcaption>
              </figure>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
