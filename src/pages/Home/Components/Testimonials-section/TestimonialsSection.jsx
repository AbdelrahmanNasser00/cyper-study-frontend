import TestimonialCard from "@/components/common/TestimonialCard";

function TestimonialsSection({ testimonials = [] }) {
  return (
    <section className="py-16 md:py-20 bg-card/40 border-y border-border/60">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
            Learner Outcomes
          </p>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-foreground mb-3">
            Trusted by Ambitious Learners
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Hear how students used Cyber Study tracks to earn promotions,
            switch disciplines, and ship real-world projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id || testimonial.name}
              {...testimonial}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
