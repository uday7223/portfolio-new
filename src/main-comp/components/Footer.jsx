import React from "react";
import { profileInfo, socialMediaLinks } from "../data/portfolioData";

const Footer = () => {
  return (
    <footer className="bg-background text-foreground w-full py-14 flex items-center border-t border-border">
      <div className="w-[90%] md:w-[82%] max-w-[1150px] mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-10 lg:gap-16">
        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
          <div className="md:max-w-[90%]">
            <h3 className="text-[22px] font-bold tracking-[2px] mb-3">
              {profileInfo.name.toUpperCase()}
            </h3>
            <p className="text-[15px] leading-relaxed text-muted-foreground mb-3">
              {profileInfo.footerSummary}
            </p>
            <p className="text-sm text-muted-foreground">
              {profileInfo.location} &middot;{" "}
              <a
                href={`mailto:${profileInfo.email}`}
                className="text-foreground underline underline-offset-4 hover:text-primary transition-colors"
              >
                {profileInfo.email}
              </a>
            </p>
          </div>
        </div>

        <div className="w-full md:w-1/2 flex flex-col items-center md:items-end text-center md:text-right">
          <div>
            <h3 className="text-[22px] font-bold tracking-[2px] mb-4">CONNECT</h3>
            <div className="flex flex-wrap gap-3 justify-center md:justify-end">
              {socialMediaLinks.map((link) => {
                const isExternal = link.url.startsWith("http");
                return (
                  <a
                    key={link.name}
                    href={link.url}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    aria-label={`Connect via ${link.name}`}
                    className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-card text-card-foreground border border-border shadow-sm text-sm font-semibold no-underline transition-all duration-200 hover:border-primary/50 hover:bg-secondary/70 hover:-translate-y-0.5"
                  >
                    <i className={`${link.icon} text-base`} aria-hidden="true"></i>
                    <span>{link.name}</span>
                  </a>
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
