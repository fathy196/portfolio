"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";

export type ShowcaseEntry = {
  slug: string;
  name: string;
  short: string;
  embed: "live" | "photo";
  url: string;
  role: string;
  points: string[];
  stack: string[];
  photo?: { desktop: string; phone: string };
};

type Mode = "desktop" | "phone";
const SIZES: Record<Mode, [number, number]> = { desktop: [1280, 800], phone: [390, 844] };

/**
 * A browser-like viewer that shows each project's real site at its real size,
 * scaled down to fit. The page keeps scrolling normally until the visitor clicks
 * the screen; then scroll goes to the site until they move away, press Esc or tap Done.
 */
export default function Showcase({ items }: { items: ShowcaseEntry[] }) {
  const [current, setCurrent] = useState(items[0].slug);
  const [mode, setMode] = useState<Mode>("desktop");
  const [active, setActive] = useState(false);
  const [opened, setOpened] = useState<string[]>([]); // sites already loaded stay mounted, so switching back is instant
  const [loaded, setLoaded] = useState<Record<string, boolean>>({});
  const [box, setBox] = useState({ scale: 0.6, height: 520 });
  const screenRef = useRef<HTMLDivElement>(null);
  const browserRef = useRef<HTMLDivElement>(null);

  const item = items.find((i) => i.slug === current) ?? items[0];
  const key = `${item.slug}:${mode}`;

  useEffect(() => {
    if (window.innerWidth < 700) setMode("phone");
  }, []);

  useEffect(() => {
    setOpened((o) => (o.includes(key) ? o : [...o, key]));
  }, [key]);

  // fit the real-size viewport into the space available
  const measure = useCallback(() => {
    const el = screenRef.current;
    if (!el) return;
    const avail = el.clientWidth;
    const [w, h] = SIZES[mode];
    if (mode === "desktop") {
      const scale = Math.min(1, avail / w);
      setBox({ scale, height: Math.round(h * scale) });
    } else {
      const height = Math.max(window.innerWidth < 700 ? 600 : 560, Math.round(800 * Math.min(1, avail / 1280)));
      setBox({ scale: Math.min(1, (height - 44) / h, (avail - 40) / w), height });
    }
  }, [mode]);

  useLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (screenRef.current) ro.observe(screenRef.current);
    return () => ro.disconnect();
  }, [measure]);

  // while a visitor is using a site, lock the page so the scroll goes to the site
  useEffect(() => {
    document.documentElement.classList.toggle("using-site", active);
    if (!active) return;
    const onKey = (e: globalThis.KeyboardEvent) => e.key === "Escape" && setActive(false);
    const onDown = (e: PointerEvent) => {
      if (!browserRef.current?.contains(e.target as Node)) setActive(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      document.documentElement.classList.remove("using-site");
    };
  }, [active]);

  const select = useCallback((slug: string) => {
    setActive(false);
    setCurrent(slug);
  }, []);

  // hero links point at #project-<slug>
  useEffect(() => {
    const fromHash = () => {
      const slug = window.location.hash.replace("#project-", "");
      if (items.some((i) => i.slug === slug)) {
        select(slug);
        document.getElementById("projects")?.scrollIntoView();
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [items, select]);

  function onTabKey(e: KeyboardEvent<HTMLButtonElement>) {
    if (!["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
    e.preventDefault();
    const i = items.findIndex((x) => x.slug === current);
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
    const next = items[(i + d + items.length) % items.length];
    select(next.slug);
    document.getElementById(`tab-${next.slug}`)?.focus();
  }

  const host = item.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const domain = host.split("/")[0];
  const [w, h] = SIZES[mode];

  return (
    <div className="showcase">
      <ul className="picker" role="tablist" aria-label="Projects">
        {items.map((p) => (
          <li key={p.slug}>
            <button
              type="button"
              role="tab"
              id={`tab-${p.slug}`}
              aria-controls="showcase-panel"
              aria-selected={p.slug === current}
              tabIndex={p.slug === current ? 0 : -1}
              onClick={() => select(p.slug)}
              onKeyDown={onTabKey}
            >
              <b>
                {p.name}
                <span className={p.embed === "live" ? "tag" : "tag photo"}>{p.embed === "live" ? "Live" : "Full-page photo"}</span>
              </b>
              <small>{p.short}</small>
            </button>
          </li>
        ))}
      </ul>

      <div className="viewer" role="tabpanel" id="showcase-panel" aria-labelledby={`tab-${item.slug}`}>
        <div className={active ? "browser active" : "browser"} ref={browserRef}>
          <div className="bar">
            <div className="addr">
              <b>{domain}</b>
              {host.slice(domain.length)}
            </div>
            {active && (
              <button type="button" className="done" onClick={() => setActive(false)}>
                Done
              </button>
            )}
            <div className="seg" role="group" aria-label="Screen size">
              {(["desktop", "phone"] as Mode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={mode === m}
                  onClick={() => {
                    setActive(false);
                    setMode(m);
                  }}
                >
                  {m === "desktop" ? "Desktop" : "Phone"}
                </button>
              ))}
            </div>
            <a className="open" href={item.url} target="_blank" rel="noopener noreferrer">
              Open site
            </a>
          </div>

          <div
            className={`screen ${mode}${active ? " active" : ""}`}
            ref={screenRef}
            style={{ height: box.height }}
            onPointerLeave={(e) => e.pointerType === "mouse" && setActive(false)}
          >
            <div
              className="viewport"
              style={{
                width: w,
                height: h,
                transform: `scale(${box.scale})`,
                // a scaled element still takes its full size in layout; pull the box back to its visual size
                marginRight: w * box.scale - w,
                marginBottom: h * box.scale - h,
              }}
            >
              {opened.map((k) => {
                const [slug, m] = k.split(":") as [string, Mode];
                const p = items.find((x) => x.slug === slug);
                if (!p || m !== mode) return null;
                const shown = k === key;
                return (
                  <div key={k} className="frame" style={{ display: shown ? "block" : "none" }}>
                    {p.embed === "live" ? (
                      <>
                        {!loaded[k] && <div className="loading">Loading {p.name}…</div>}
                        <iframe
                          src={p.url}
                          title={`${p.name} live site`}
                          onLoad={() => setLoaded((l) => ({ ...l, [k]: true }))}
                        />
                      </>
                    ) : (
                      <div className="scroller" tabIndex={shown ? 0 : -1} aria-label={`${p.name}, full page`}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.photo?.[m]} alt={`Full-page screenshot of the ${p.name} website, ${m} view`} loading="lazy" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            {!active && (
              <button type="button" className="shield" onClick={() => setActive(true)}>
                <span>Click to use this site</span>
              </button>
            )}
          </div>
        </div>

        <div className="about" aria-live="polite">
          <div>
            <h3>{item.name}</h3>
            <p className="role">{item.role}</p>
            <ul>
              {item.points.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Built with</h4>
            <ul className="chips">
              {item.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <p className="note">
              {item.embed === "live"
                ? `You're looking at the live site, loaded from ${domain}.`
                : `${domain} doesn't allow being shown inside other pages, so this is a full-page photo you can scroll. Use Open site for the real thing.`}
            </p>
            <Link className="case" href={`/projects/${item.slug}/`}>
              Read how I built {item.name}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
