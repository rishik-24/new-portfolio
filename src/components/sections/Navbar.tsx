"use client";

import { useEffect, useState } from "react";

const links = [
  { id: 1, name: "Home", href: "#" },
  { id: 2, name: "Projects", href: "#" },
  { id: 3, name: "About", href: "#" },
  { id: 4, name: "Contact", href: "#" },
];

function SplitHoverText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <span
      className={`split-hover-wrap ${className}`}
      aria-label={text}>
      <span
        className="split-hover-top"
        aria-hidden>
        {text.split("").map((char, i) => (
          <span
            key={i}
            className="split-char"
            style={{ transitionDelay: `${i * 18}ms` }}>
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </span>
      <span
        className="split-hover-bottom"
        aria-hidden>
        {text.split("").map((char, i) => (
          <span
            key={i}
            className="split-char"
            style={{ transitionDelay: `${i * 18}ms` }}>
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </span>

      <style>{`
        .split-hover-wrap {
          position: relative;
          display: inline-flex;
          overflow: hidden;
          cursor: pointer;
          
        }

        .split-hover-wrap:hover {
          color: #e76f51;
        }

        .split-hover-top,
        .split-hover-bottom {
          display: flex;
        }

        .split-hover-bottom {
          position: absolute;
          top: 100%;
          left: 0;
        }

        .split-hover-top .split-char,
        .split-hover-bottom .split-char {
          display: inline-block;
          transition: transform 0.35s cubic-bezier(0.76, 0, 0.24, 1);
        }

        .split-hover-wrap:hover .split-hover-top .split-char {
          transform: translateY(-100%);
        }

        .split-hover-wrap:hover .split-hover-bottom .split-char {
          transform: translateY(-100%);
        }
      `}</style>
    </span>
  );
}

function UnderlineHoverText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <span className={`underline-hover ${className}`}>
      {text}
      <style>{`
        .underline-hover {
          position: relative;
          display: inline-block;
          letter-spacing: 0.15em;
        }
        .underline-hover::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 100%;
          height: 1px;
          background: currentColor;
          transform: scaleX(0);
          transform-origin: right;
          transition: transform 0.4s cubic-bezier(0.76, 0, 0.24, 1);
        }
        .underline-hover:hover::after {
          transform: scaleX(1);
          transform-origin: left;
        }
      `}</style>
    </span>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => {
    setOpen((prev) => !prev);
    document.body.style.overflow = !open ? "hidden" : "";
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) toggleMenu();
    };

    window.addEventListener("scroll", handleScroll);
    document.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  return (
    <>
      {/* NAVBAR */}
      <nav className="fixed top-0 z-50 flex h-20 w-full items-center justify-between px-6 py-4 transition-colors sm:px-8 md:px-10 lg:px-16 xl:px-24 2xl:px-30">
        {/* LOGO */}
        <a
          href="/"
          className="z-50 flex items-center gap-2">
          <span className="text-sm font-medium whitespace-nowrap">
            <UnderlineHoverText text="RR" />
          </span>
        </a>

        {/* MENU BUTTON — now uses SplitHoverText */}
        <div className="z-50 flex items-center gap-3">
          <button
            onClick={toggleMenu}
            className="group flex cursor-pointer items-center gap-3">
            {/* Icon */}
            <div className="relative flex h-5 w-7 items-center justify-center">
              {/* Line 1 */}
              <span
                className={`absolute h-0.5 w-full origin-center bg-white transition-all duration-300 ${open ? "rotate-45" : "-translate-y-1.5"}`}
              />

              {/* Line 2 */}
              <span
                className={`absolute h-0.5 w-full origin-center bg-white transition-all duration-300 ${open ? "-rotate-45" : "translate-y-1.5"}`}
              />
            </div>

            {/* Text */}
            {/* <UnderlineHoverText text={open ? "Close" : "Menu"} /> */}
          </button>
        </div>
      </nav>

      {/* OVERLAY */}
      <div
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center bg-white/50 backdrop-blur-3xl transition-opacity duration-500 dark:bg-black/50 ${
          open ?
            "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
        }`}>
        {/* LINKS */}
        <div className="mb-12 flex flex-col items-center gap-1">
          {links.map((link, i) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => open && toggleMenu()}
              className={`transform text-5xl font-bold tracking-wide uppercase transition-all duration-500 hover:text-blue-600 md:text-7xl ${
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
              style={{ transitionDelay: `${i * 0.1}s` }}>
              <SplitHoverText text={link.name} />
            </a>
          ))}
        </div>

        {/* DIVIDER */}
        <div
          className={`mb-8 h-px w-64 bg-gray-300 transition-all duration-500 dark:bg-gray-700 ${
            open ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
          }`}
        />

        {/* SOCIALS */}
        <div
          className={`flex gap-6 text-xs tracking-widest text-gray-500 uppercase transition-all duration-500 ${
            open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}>
          {["X (Twitter)", "Instagram", "LinkedIn", "GitHub"].map((s) => (
            <a
              key={s}
              href="#">
              <UnderlineHoverText text={s} />
            </a>
          ))}
        </div>

        {/* FOOTER */}
        <span
          className={`absolute bottom-6 left-6 text-[10px] tracking-widest text-gray-500 uppercase transition ${
            open ? "opacity-100" : "opacity-0"
          }`}>
          © 2025 — All rights reserved
        </span>
      </div>
    </>
  );
}
