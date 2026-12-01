import { notFound } from "next/navigation";
import Image from "next/image";
import Button from "@/components/Button";
import TextLink from "@/components/TextLink";
import CtaBand from "@/components/CtaBand";
import { ProjectCover } from "@/components/ProjectCard";
import { projects, getProject, getNextProject } from "@/data/projects";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  return project ? { title: project.name, description: project.summary } : {};
}

export default async function CaseStudy({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = getNextProject(slug);
  const index = projects.indexOf(project);

  return (
    <>
      <section className="page-intro container">
        <TextLink href="/work">All work</TextLink>
        <h1>{project.name}</h1>
        <p className="lead">{project.tagline}</p>
      </section>

      <section className="container" data-reveal>
        <ProjectCover
          project={project}
          index={index}
          eager
          src={project.coverImg ?? project.image}
          alt={project.coverImg ? (project.coverAlt ?? `${project.name} case study cover`) : project.imageAlt}
        />
        <dl className="meta-grid">
          <div><dt>Client</dt><dd>{project.client}</dd></div>
          <div><dt>Year</dt><dd>{project.year}</dd></div>
          <div><dt>Timeline</dt><dd>{project.duration}</dd></div>
          <div><dt>Services</dt><dd>{project.services.join(", ")}</dd></div>
        </dl>
        {project.liveUrl && (
          <p>
            <a className="text-link" href={project.liveUrl} target="_blank" rel="noreferrer">
              Visit live site
            </a>
          </p>
        )}
      </section>

      <section className="section container case-block" data-reveal>
        <h2>Overview</h2>
        <p className="lead">{project.overview}</p>
      </section>

      <section className="section-s container case-block" data-reveal>
        <h2>The challenge</h2>
        <p className="lead">{project.challenge}</p>
      </section>

      <section className="container case-images" aria-label="Project images" data-reveal>
        {project.caseImages.map((image, imageIndex) => (
          <div className="case-image" key={imageIndex}>
            {image ? (
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 48rem) 100vw, (max-width: 80rem) 50vw, 580px"
              />
            ) : (
              <div className="case-image-placeholder">
                <span>Project image {String(imageIndex + 1).padStart(2, "0")}</span>
                <span>Image coming soon</span>
              </div>
            )}
          </div>
        ))}
      </section>

      <section className="section container">
        <h2 className="block-title" data-reveal>Our approach</h2>
        <ol className="step-list">
          {project.approach.map((step) => (
            <li key={step.title} data-reveal>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="solution section">
        <div className="container">
          <h2 className="block-title" data-reveal>The solution</h2>
          <div className="solution-grid">
            {project.solution.map((item) => (
              <div key={item.title} data-reveal>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section container case-block" data-reveal>
        <h2>The outcome</h2>
        <div>
          <ul className="check-list check-list-large">
            {project.results.map((result) => (
              <li key={result}>{result}</li>
            ))}
          </ul>
          <p className="stack">Built with {project.stack.join(", ")}.</p>
        </div>
      </section>

      <section className="next-project container" data-reveal>
        <p>Next project</p>
        <h2>{next.name}</h2>
        <Button href={`/work/${next.slug}`} variant="ghost">
          View case study
        </Button>
      </section>

      <CtaBand />
    </>
  );
}
