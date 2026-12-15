import React from "react";
import { profileInfo, socialMediaLinks } from "../data/portfolioData";

const Footer = () => {
  return (
    <footer className="bg-background text-foreground w-full py-16 min-h-[35vh] flex items-center border-t border-border">
      <div className="w-[90%] md:w-[80%] mx-auto flex flex-col md:flex-row justify-between gap-10 lg:gap-20">
        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
          <div className="md:max-w-[85%]">
            <h3 className="text-[24px] font-bold tracking-[2px] mb-3">
              {profileInfo.name.toUpperCase()}
            </h3>
            <p className="text-[1rem] leading-relaxed text-muted-foreground mb-3">
              {profileInfo.footerSummary}
            </p>
            <p className="text-sm text-muted-foreground">
              {profileInfo.location} &middot;{" "}
              <a
                href={`mailto:${profileInfo.email}`}
                className="text-foreground underline underline-offset-4 hover:text-primary"
              >
                {profileInfo.email}
              </a>
            </p>
          </div>
        </div>

        <div className="w-full md:w-1/2 flex flex-col items-center md:items-end text-center md:text-left">
          <div className="md:max-w-[90%]">
            <h3 className="text-[24px] font-bold tracking-[2px] mb-4">SOCIAL</h3>
            <div className="flex flex-wrap bg-black shadow-[1px_1px_40px_4px_rgba(119,119,131,0.411)] rounded-[10px] p-2 gap-3 justify-center md:justify-start">
              {socialMediaLinks.map((link) => {
                const isExternal = link.url.startsWith("http");
                return (
                  <div key={link.name} className="p-2 transition-transform duration-200 hover:scale-110">
                    <a
                      href={link.url}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      aria-label={`Visit ${link.name}`}
                      title={link.name}
                      className="block"
                    >
                      <i className={`${link.icon} text-xl`} style={{ color: "white" }} aria-hidden="true"></i>
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
