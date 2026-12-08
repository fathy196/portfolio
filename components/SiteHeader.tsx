"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { asset, site } from "@/lib/data";

const nav = [
  { href: "/#projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#contact", label: "Contact" },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={scrolled ? "head scrolled" : "head"}>
      <div className="wrap">
        <Link className="brand" href="/">
          <span className="mark" aria-hidden="true">
            FA
          </span>
          {site.name}
        </Link>
        <nav aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
        <a className="btn" href={asset(site.cv)} download>
          Download CV
        </a>
      </div>
    </header>
  );
}
