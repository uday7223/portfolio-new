import React from "react";
import { Calendar, FolderGit2 } from "lucide-react";
import { resumeProjects } from "../data/portfolioData";

const Projects = () => {
  return (
    <section
      id="projects"
      className="flex flex-col items-center py-20 px-5 bg-background text-foreground scroll-mt-24"
      data-aos="fade-up"
    >
      <div className="text-center mb-14 max-w-[800px] mx-auto">
        <h2 className="text-[32px] md:text-[40px] font-bold tracking-[2px] mb-4 text-foreground">
          PROJECTS
        </h2>
        <p className="text-[17px] md:text-[20px] font-medium leading-[1.6] text-muted-foreground">
          Full-stack applications and system builds I have designed and
          engineered end to end.
        </p>
      </div>

      <div className="w-[92%] md:w-[85%] max-w-[1150px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {resumeProjects.map((project) => (
            <article
              key={project.title}
              className="bg-card text-card-foreground rounded-[16px] p-6 border border-border shadow-sm flex flex-col justify-between transition-all duration-300 hover:border-primary/40 hover:-translate-y-1"
              data-aos="zoom-in-up"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <FolderGit2 className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                    <h3 className="text-[20px] font-bold text-foreground">
                      {project.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold bg-secondary text-secondary-foreground px-2.5 py-1 rounded-full border border-border/60 shrink-0">
                    <Calendar className="w-3 h-3" aria-hidden="true" />
                    {project.date}
                  </span>
                </div>

                <ul className="space-y-2 mb-5 list-disc pl-5 text-[15px] leading-relaxed text-muted-foreground">
                  {project.highlights.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 pt-3 border-t border-border/60">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white px-3 py-1 rounded-[20px] text-[11px] font-semibold uppercase tracking-wider shadow-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
