import SectionHeading from "./ui/SectionHeading";
import FadeIn from "./ui/FadeIn";
import { testimonialsData } from "../data/testimonials";
import fallbackAvatar from "../Assets/placeholderimage.png";

export default function Testimonials() {
  return (
    <section id={testimonialsData.sectionId} className="bg-surface py-12 sm:py-16 dark:bg-bg">
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <SectionHeading
          eyebrow={testimonialsData.eyebrow}
          title={testimonialsData.title}
          subtitle={testimonialsData.subtitle}
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonialsData.testimonials.map((testimonial, index) => {
            const avatarSrc = testimonial.avatar || fallbackAvatar;

            return (
              <FadeIn key={testimonial.name} delay={index * 0.05} className="h-full min-w-0">
                <figure className="card-lift flex h-full min-w-0 flex-col rounded-3xl border border-line bg-surface p-5 shadow-card sm:p-6">
                  <figcaption className="flex min-w-0 items-center gap-4">
                    <img
                      src={avatarSrc}
                      alt={testimonial.avatarAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-14 w-14 shrink-0 rounded-full object-cover"
                      onError={(event) => {
                        event.currentTarget.src = fallbackAvatar;
                      }}
                    />
                    <div className="min-w-0">
                      <p className="font-display text-base font-semibold text-ink">{testimonial.name}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{testimonial.role}</p>
                    </div>
                  </figcaption>

                  <blockquote className="mt-5 flex-1 border-t border-line pt-5 text-sm leading-7 text-muted">
                    <p>“{testimonial.quote}”</p>
                  </blockquote>
                </figure>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
