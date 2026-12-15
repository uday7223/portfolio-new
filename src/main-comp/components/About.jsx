import React from "react";
import { GraduationCap, Award } from "lucide-react";
import {
  educationAndCertifications,
  skillCategories,
} from "../data/portfolioData";

const About = () => {
  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="about"
      className="flex flex-col items-center bg-background py-12 pb-16 relative w-[92%] md:w-[82%] lg:w-[80%] mx-auto rounded-[16px] my-12 shadow-xl dark:shadow-none border border-border scroll-mt-24"
      data-aos="fade-up"
    >
      <div className="w-full text-center mb-8 px-4">
        <h2 className="text-[32px] md:text-[40px] font-bold tracking-[2px] mb-4 text-foreground">
          ABOUT ME
        </h2>
        <p className="text-[17px] md:text-[20px] font-medium leading-[1.6] max-w-[800px] mx-auto text-muted-foreground">
          Here you will find more information about my background, engineering
          focus, technical skills, and education.
        </p>
      </div>

      <div
        className="flex flex-col lg:flex-row justify-between gap-8 w-[92%] mx-auto"
        data-aos="fade-up"
      >
        <div
          className="flex-1 text-left p-6 md:p-8 bg-card rounded-[16px] shadow-sm border border-border flex flex-col justify-between"
          data-aos="fade-right"
        >
          <div>
            <h3 className="text-[24px] font-bold mb-5 text-card-foreground">
              Get to know me!
            </h3>
            <div className="space-y-4 text-[16px] md:text-[17px] leading-[1.75] text-muted-foreground">
              <p>
                I&apos;m a{" "}
                <span className="font-bold text-foreground">
                  Software Engineer
                </span>{" "}
                with nearly 2 years of experience building and optimizing
                full-stack web applications using{" "}
                <span className="font-bold text-foreground">
                  React.js, Next.js, TypeScript, Node.js, Express.js, and SQL
                  databases
                </span>
                .
              </p>
              <p>
                Most recently at{" "}
                <span className="font-bold text-foreground">
                  Dheyo AI Private Limited
                </span>
                , I worked as a core frontend contributor on the Heyo AI Content
                Generation platform—cutting initial JS bundle sizes by ~98%,
                accelerating content loading by 55–65%, migrating data fetching
                to TanStack Query, and building an Admin Panel and dynamic
                feature-control system from scratch.
              </p>
              <p>
                I enjoy architecting reusable UI systems, optimizing real-world
                web performance, and shipping clean, production-ready features
                end to end. If you have an opportunity or project where I can
                contribute and grow, feel free to{" "}
                <span className="font-bold text-foreground">contact me</span>.
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-border">
            <h4 className="text-[18px] font-bold mb-4 text-card-foreground">
              Education &amp; Certifications
            </h4>
            <div className="space-y-3">
              {educationAndCertifications.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 p-3 rounded-[10px] bg-secondary/50 border border-border/60"
                >
                  <div className="mt-0.5 text-primary shrink-0">
                    {item.type === "Certification" ? (
                      <Award className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <GraduationCap className="w-5 h-5" aria-hidden="true" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-sm md:text-base text-foreground">
                      {item.title}
                    </p>
                    <p className="text-xs md:text-sm text-muted-foreground">
                      {item.institution} &middot; {item.period}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex-1 text-left p-6 md:p-8 bg-card rounded-[16px] shadow-sm border border-border">
          <h3 className="text-[24px] font-bold mb-5 text-card-foreground">
            Technical Skills
          </h3>
          <div className="space-y-5">
            {skillCategories.map((group) => (
              <div key={group.category}>
                <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
                  {group.category}
                </h4>
                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((skill) => (
                    <span
                      className="px-3.5 py-1.5 bg-secondary text-secondary-foreground text-[13px] md:text-[15px] font-semibold rounded-[8px] border border-border/50 transition-all duration-300 hover:bg-secondary/80 hover:scale-105"
                      key={skill}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <button
        className="mt-10 bg-primary text-primary-foreground text-[17px] font-bold leading-[30px] px-10 py-3 rounded-[6px] border-none cursor-pointer transition-all duration-300 tracking-[2px] hover:bg-primary/90 hover:-translate-y-[2px] shadow-md"
        onClick={scrollToContact}
        aria-label="Contact me"
      >
        CONTACT
      </button>
    </section>
  );
};

export default About;
