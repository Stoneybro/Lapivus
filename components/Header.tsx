"use client";
import { useEffect, useRef, useState } from "react";
import { Brand } from "./Brand";

const links = [
  ["What We Do", "#what-we-do"], ["Our Focus", "#our-focus"],
  ["Who We Work With", "#who-we-work-with"], ["Contact", "#contact"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 801px)");
    const close = () => setOpen(false);
    const escape = (event: KeyboardEvent) => {
      if (open && event.key === "Escape") { close(); toggle.current?.focus(); }
    };
    document.addEventListener("keydown", escape);
    desktop.addEventListener("change", close);
    return () => { document.removeEventListener("keydown", escape); desktop.removeEventListener("change", close); };
  }, [open]);
  return <header className="masthead">
    <div className="wrap flex items-center justify-between">
      <Brand />
      <button ref={toggle} type="button" className="menu-toggle" aria-controls="navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}<span aria-hidden="true" className={open ? "menu-mark active" : "menu-mark"} />
      </button>
      <nav id="navigation" aria-label="Main navigation" className={open ? "nav open" : "nav"}>
        {links.map(([name, href]) => <a key={href} href={href} className={href === "#contact" ? "nav-contact" : ""} onClick={() => setOpen(false)}>{name}</a>)}
      </nav>
    </div>
  </header>;
}
