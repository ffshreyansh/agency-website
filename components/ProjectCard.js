import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "./ArrowIcon";

// Shows the project image when there is one, otherwise the typographic cover.
export function ProjectCover({ project, index = 0, sizes = "(max-width: 1280px) 100vw, 1184px", eager = false, alt, src = project.image }) {
  if (src) {
    return (
      <div className="cover cover-image">
        <Image
          src={src}
          alt={alt ?? project.imageAlt ?? ""}
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          style={{ objectPosition: project.imagePosition ?? "center" }}
        />
      </div>
    );
  }

  return (
    <div className="cover" data-variant={index % 3} aria-hidden="true">
      <span className="cover-orbit" />
      <span className="cover-top">
        <span>{project.category}</span>
        <span className="cover-year">{project.year}</span>
      </span>
      <span className="cover-name">{project.name}</span>
    </div>
  );
}

export default function ProjectCard({ project, index = 0, size = "regular" }) {
  const sizes =
    size === "large" ? "(max-width: 1280px) 100vw, 1184px" : "(max-width: 48rem) 100vw, 600px";

  return (
    <article className={`project-card project-card-${size}`} data-reveal>
      <Link href={`/work/${project.slug}`} className="project-link">
        <div className="project-media">
          {/* alt is empty here because the heading below already names the link */}
          <ProjectCover project={project} index={index} sizes={sizes} alt="" />
          <span className="project-open" aria-hidden="true">
            <ArrowIcon size={22} />
          </span>
        </div>
        <div className="project-body">
          {project.image ? (
            <div className="project-title">
              <h3>{project.name}</h3>
              <span className="project-meta">
                {project.category} · {project.year}
              </span>
            </div>
          ) : (
            // The typographic cover already shows these, so keep them for screen readers only
            <h3 className="sr-only">
              {project.name}, {project.category}, {project.year}
            </h3>
          )}
          <p>{project.tagline}</p>
        </div>
      </Link>
    </article>
  );
}