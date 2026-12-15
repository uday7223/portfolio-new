import React from "react";
import SplitText from "../../components/react-bits/SplitText";
import { profileInfo } from "../data/portfolioData";

const Hero = () => {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      className="w-[90%] md:w-[68%] lg:w-[60%] text-center my-auto px-4 md:px-0 py-10 relative z-10"
      data-aos="zoom-in"
    >
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground border border-border text-xs md:text-sm font-semibold tracking-wide mb-4">
        <span>{profileInfo.title}</span>
        <span aria-hidden="true">•</span>
        <span>{profileInfo.location}</span>
      </div>

      <SplitText
        text={`HEY, I'M ${profileInfo.name.toUpperCase()}`}
        className="text-[32px] md:text-[42px] lg:text-[60px] font-extrabold leading-[1.3] md:leading-[1.35] lg:leading-[84px] text-center my-4 md:my-[24px] text-foreground"
        delay={0.08}
      />

      <p className="text-[16px] md:text-[19px] lg:text-[21px] font-normal leading-relaxed text-center my-5 md:my-[24px] text-muted-foreground max-w-[780px] mx-auto">
        {profileInfo.heroSummary}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4 mt-6">
        <button
          className="bg-[#112D4E] text-[15px] md:text-[18px] font-bold leading-[30px] min-w-[160px] md:min-w-[200px] py-3 px-6 rounded-[6px] border-none text-white cursor-pointer transition-transform duration-150 ease-out tracking-[2px] md:tracking-[4px] hover:bg-[#112d4ee5] hover:-translate-y-0.5 shadow-md"
          onClick={() => scrollToSection("projects")}
          aria-label="View my projects"
        >
          PROJECTS
        </button>
        <button
          className="bg-background text-foreground text-[15px] md:text-[18px] font-bold leading-[30px] min-w-[160px] md:min-w-[200px] py-3 px-6 rounded-[6px] border border-border cursor-pointer transition-all duration-150 ease-out tracking-[2px] md:tracking-[3px] hover:bg-secondary hover:-translate-y-0.5 shadow-sm"
          onClick={() => scrollToSection("experience")}
          aria-label="View my experience"
        >
          EXPERIENCE
        </button>
      </div>
    </div>
  );
};

export default Hero;
