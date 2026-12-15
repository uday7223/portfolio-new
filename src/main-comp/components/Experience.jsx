import React from "react";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { experiences } from "../data/portfolioData";

const Experience = () => {
  return (
    <section
      id="experience"
      className="flex flex-col items-center py-16 px-5 bg-background text-foreground scroll-mt-24"
      data-aos="fade-up"
    >
      <div className="text-center mb-12 max-w-[800px] mx-auto">
        <h2 className="text-[32px] md:text-[40px] font-bold tracking-[2px] mb-4 text-foreground">
          EXPERIENCE
        </h2>
        <p className="text-[17px] md:text-[20px] font-medium leading-[1.6] text-muted-foreground">
          My professional journey building production web applications,
          optimizing frontend performance, and collaborating across full-stack
          teams.
        </p>
      </div>

      <div className="w-full max-w-[1000px] space-y-8 relative">
        {experiences.map((exp, index) => (
          <article
            key={`${exp.company}-${exp.period}`}
            className="bg-card text-card-foreground rounded-[16px] p-6 md:p-8 border border-border shadow-md dark:shadow-none transition-all duration-300 hover:border-primary/40"
            data-aos={index % 2 === 0 ? "fade-up" : "fade-up"}
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-5 pb-4 border-b border-border">
              <div>
                <div className="flex items-center gap-2.5 text-primary mb-1">
                  <Briefcase className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <h3 className="text-[22px] md:text-[24px] font-bold text-foreground">
                    {exp.role}
                  </h3>
                </div>
                <p className="text-[17px] md:text-[18px] font-semibold text-muted-foreground">
                  {exp.company}
                </p>
              </div>

              <div className="flex flex-wrap md:flex-col md:items-end gap-2 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 font-semibold text-foreground bg-secondary px-3 py-1 rounded-full border border-border/60">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  {exp.period}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  {exp.location}
                </span>
              </div>
            </div>

            <ul className="space-y-2.5 mb-6 list-disc pl-5 text-[15px] md:text-[16px] leading-relaxed text-muted-foreground">
              {exp.highlights.map((bullet, bulletIdx) => (
                <li key={bulletIdx}>{bullet}</li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2">
              {exp.technologies.map((tech) => (
                <span
                  key={tech}
                  className="bg-secondary text-secondary-foreground px-3 py-1 rounded-[20px] text-[12px] font-semibold tracking-wide border border-border/60"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Experience;
