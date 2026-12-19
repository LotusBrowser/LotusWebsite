"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SITE } from "../config/site";

const FOOTER_SECTIONS = [
  {
    title: "Products",
    links: [
      { label: "Lotus Browser", href: "/products/lotus" },
      { label: "Previous Versions", href: "/products/lotus/versions" },
      { label: "Lotus Games", href: "/products/games" },
      { label: "SysInfo", href: "/products/sysinfo" },
      { label: "LotusPlay", href: "/products/play" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "Lotus Discord", href: SITE.discordUrl, external: true },
      { label: "GitHub", href: SITE.githubUrl, external: true },
      { label: "Sponsored Projects", href: "/sponsor" },
      { label: "Support Tickets", href: "/tickets" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Software License", href: "/license" },
    ],
  },
];

export default function Footer() {
  const contentRef = useRef<HTMLDivElement>(null);
  const fullRef = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [full, setFull] = useState(0);
  const [reveal, setReveal] = useState(0);
  const [pinned, setPinned] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [animate, setAnimate] = useState(false);

  // Scroll-driven reveal
  const update = useCallback(() => {
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - window.innerHeight;
    const next = window.scrollY - (maxScroll - fullRef.current);
    setReveal(Math.round(Math.min(Math.max(next, 0), fullRef.current)));
  }, []);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const measure = () => {
      fullRef.current = el.scrollHeight;
      setFull(el.scrollHeight);
      document.documentElement.style.setProperty("--footer-full-h", `${el.scrollHeight}px`);
      update();
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  useEffect(() => setDismissed(false), [reveal]);

  const height = pinned ? full : dismissed ? 0 : reveal;
  const open = height >= full && full > 0;

  const toggle = () => {
    setAnimate(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAnimate(false), 400);
    if (open) {
      setPinned(false);
      if (reveal > 0) setDismissed(true);
    } else {
      setPinned(true);
    }
  };

  return (
    <footer className="site-footer">
      <button
        type="button"
        className="footer-bricks"
        onClick={toggle}
        aria-expanded={open}
        aria-controls="footer-panel"
        aria-label={open ? "Collapse footer" : "Expand footer"}
      />
      <div
        id="footer-panel"
        className={`footer-panel${animate ? " is-animating" : ""}`}
        style={{ height }}
        inert={height <= 0}
      >
        <div ref={contentRef} className="footer-inner">
          <nav className="footer-columns" aria-label="Footer">
            {FOOTER_SECTIONS.map((section) => (
              <div key={section.title} className="footer-col">
                <h2 className="footer-heading">{section.title}</h2>
                <ul>
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <p>© 2026 {SITE.name}. <a href={SITE.licenseUrl} target="_blank" rel="noopener noreferrer">Source-Available License</a></p>
        </div>
      </div>
    </footer>
  );
}