import type { ProjectItem } from "../types/project";
import { projects } from "../data/projects";
interface ProjectsProps {
  projectsList?: ProjectItem[];
}
export function Projects({ projectsList = [] }: ProjectsProps) {
  const items = projectsList.length ? projectsList : projects;
  return (
    <section
      id="projects"
      className="projects-section"
      aria-labelledby="projects-title"
    >
      <div className="container portfolio-story">
        <div className="section-heading">
          <h2 id="projects-title">
            Negócios diferentes.
            <br />
            Soluções também.
          </h2>
          <p>
            Projetos autorais para empreendimentos reais, uma solução em uso e
            um protótipo. Cada trabalho tem sua história.
          </p>
          <nav className="project-index" aria-label="Índice dos projetos">
            {items.map((project, index) => (
              <a key={project.title} href={`#project-${index + 1}`}>
                {project.title}
              </a>
            ))}
          </nav>
        </div>
        <div className="projects-grid">
          {items.map((project, index) => (
            <article
              className="project"
              id={`project-${index + 1}`}
              key={project.title}
            >
              {project.imageUrl && (
                <figure className="project-figure">
                  <img
                    src={project.imageUrl}
                    alt={`Apresentação do projeto ${project.title}${project.imageNote ? ", versão anterior" : ""}`}
                    loading="lazy"
                    decoding="async"
                    width="1600"
                    height="900"
                  />
                  {project.imageNote && (
                    <figcaption>{project.imageNote}</figcaption>
                  )}
                </figure>
              )}
              <div className="project-title">
                <h3>{project.title}</h3>
                {project.status && (
                  <span className="project-status">{project.status}</span>
                )}
              </div>
              <p className="project-category">{project.category}</p>
              <p className="project-description">{project.description}</p>
              <div className="project-links">
                {project.liveUrl && (
                  <a
                    className="text-link"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.linkLabel || "Conhecer o projeto"}
                    <span className="visually-hidden">
                      : {project.title} (abre em nova aba)
                    </span>
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    className="text-link"
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ver código
                    <span className="visually-hidden"> de {project.title}</span>
                  </a>
                )}
                {project.techs?.length > 0 && (
                  <details className="project-techs">
                    <summary>Tecnologias</summary>
                    <p>{project.techs.join(", ")}</p>
                  </details>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
