import Button from "@/components/Button";
import TextLink from "@/components/TextLink";
import SectionHeading from "@/components/SectionHeading";
import ServiceRow from "@/components/ServiceRow";
import ProjectCard from "@/components/ProjectCard";
import CtaBand from "@/components/CtaBand";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { testimonials } from "@/data/testimonials";

const statement =
  "We combine strategy, design and engineering so the things we build look sharp and work hard.";

export default function Home() {
  const featured = projects.slice(0, 3);

  return (
    <>
      <section className="hero container">
        <div className="hero-stage">
          <h1>
            <span className="hero-line">Digital products </span>
            <span className="hero-line">
              built to perform<span className="volt-dot">.</span>
            </span>
          </h1>
          <div className="hero-art" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </div>
        <div className="hero-foot">
          <p className="lead">SEO, Shopify and custom software for ambitious businesses.</p>
          <div className="actions">
            <Button href="/contact">Start a project</Button>
            <Button href="/work" variant="ghost">
              View our work
            </Button>
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHeading title="What we do best." text="Four disciplines, one team, built around your growth." />
        <div className="service-list">
          {services.map((service, index) => (
            <ServiceRow key={service.title} service={service} index={index} />
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="section-split" data-reveal>
          <h2>Selected work.</h2>
          <TextLink href="/work">All projects</TextLink>
        </div>
        <div className="project-grid">
          {featured.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} size={index === 0 ? "large" : "regular"} />
          ))}
        </div>
      </section>

      <section className="statement section container">
        <p>
          {statement.split(" ").map((word, index) => (
            <span key={index} className="statement-word" style={{ "--i": index }}>
              {word}{" "}
            </span>
          ))}
        </p>
      </section>

      <section className="testimonials section" aria-labelledby="testimonials-title">
        <div className="container">
          <div className="section-heading" data-reveal>
            <h2 id="testimonials-title">Good work, good people.</h2>
            <p className="lead">A few words from the people we&apos;ve worked with.</p>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((testimonial) => (
              <figure className="testimonial-card" key={testimonial.name} data-reveal>
                <span className="testimonial-mark" aria-hidden="true">&ldquo;</span>
                <blockquote>
                  <p>{testimonial.quote}</p>
                </blockquote>
                <figcaption className="testimonial-person">
                  <div>
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.company ? `${testimonial.role} · ${testimonial.company}` : testimonial.role}</span>
                  </div>
                  <time dateTime={testimonial.date}>{testimonial.dateLabel}</time>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}