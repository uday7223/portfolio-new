import React, { useState } from "react";
import logo from "../../assets/logo.jpg";
import ThemeToggle from "./ThemeToggle";
import { profileInfo, socialMediaLinks } from "../data/portfolioData";

const NAV_ITEMS = ["HOME", "ABOUT", "EXPERIENCE", "PROJECTS", "CONTACT"];

const Header = () => {
  const [isResponsive, setIsResponsive] = useState(false);

  const toggleMenu = () => {
    setIsResponsive((prev) => !prev);
  };

  return (
    <>
      <header className="w-full flex justify-between items-center px-5 py-2.5 fixed top-0 z-[1000] text-foreground bg-background/95 backdrop-blur-md transition-all duration-1000 min-h-[70px] border-b border-border shadow-sm dark:shadow-none">
        <div className="flex items-center gap-4 md:gap-8 flex-1">
          <a href="/" aria-label="Go to homepage">
            <img
              src={logo}
              alt={`${profileInfo.name} Logo`}
              className="w-[46px] h-[46px] md:w-[50px] md:h-[50px] rounded-full transition-all duration-200 hover:shadow-[1px_1px_20px_0px_white]"
            />
          </a>
          <p className="mb-0 m-0 no-underline text-foreground font-bold text-lg md:text-xl whitespace-nowrap">
            {profileInfo.name.toUpperCase()} &nbsp;
            <i className="fa-solid fa-heart" aria-hidden="true"></i>
          </p>
        </div>

        <div className="flex-none">
          <ul
            className={`list-none flex items-center gap-2 lg:gap-4 ${
              isResponsive
                ? "flex-col absolute top-full left-0 right-0 bg-background/95 backdrop-blur-md rounded-b-[15px] shadow-lg py-5 pt-0 z-[1000] border-b border-border"
                : "hidden md:flex"
            }`}
          >
            {NAV_ITEMS.map((item) => (
              <li key={item} className={isResponsive ? "block m-0 w-full" : "m-0 p-0"}>
                <a
                  href={item === "HOME" ? "/" : `#${item.toLowerCase()}`}
                  onClick={() => setIsResponsive(false)}
                  aria-label={`Go to ${item.toLowerCase()} section`}
                  className={`no-underline text-foreground font-medium px-3 lg:px-4 py-2.5 rounded-[5px] hover:text-primary transition-colors duration-300 ${
                    isResponsive ? "block text-center text-[16px] w-full py-4" : ""
                  }`}
                >
                  {item}
                </a>
              </li>
            ))}
            <li className="theme-toggle-container ml-2 lg:ml-4">
              <ThemeToggle />
            </li>
          </ul>

          {/* Mobile Menu Button (Hamburger) - Visible only on small screens */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              className="bg-transparent border-none text-foreground text-[18px] p-2 cursor-pointer w-[40px] h-[40px] flex items-center justify-center"
              onClick={toggleMenu}
              aria-label="Toggle navigation menu"
              aria-expanded={isResponsive}
            >
              <i className={isResponsive ? "fa fa-times" : "fa fa-bars"} aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </header>

      {/* Social Media Sidebar - Hidden on mobile */}
      <div className="hidden md:block fixed top-[32%] left-0 bg-background/95 backdrop-blur-sm border border-border shadow-lg p-2 rounded-r-[10px] z-[900]">
        {socialMediaLinks.map((link) => {
          const isExternal = link.url.startsWith("http");
          return (
            <div key={link.name} className="p-3 cursor-pointer">
              <a
                href={link.url}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                aria-label={`Visit ${link.name}`}
                title={link.name}
                className="block text-xl hover:scale-110 transition-transform duration-200"
              >
                <i className={link.icon} style={{ color: "var(--foreground)" }} aria-hidden="true"></i>
              </a>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Header;
