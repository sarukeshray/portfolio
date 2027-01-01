import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const pages = ["Home", "About", "Projects", "Experience", "Achievements"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main > section[id]"));
    function update() {
      header.current?.classList.toggle("solid", window.scrollY > 36);
      const current = sections.filter(s => s.getBoundingClientRect().top <= innerHeight * 0.32).pop();
      setActive(current?.id ?? "home");
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape" && toggle.current?.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.current.focus();
      }
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("keydown", escape);
    };
  }, []);

  return (
    <header ref={header} className={open ? "menu-open" : ""} onBlur={e => {
      if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
    }}>
      <div className="bar frame">
        <a href="#home" className="logo" aria-label="Sarukesh Vairam home" onClick={() => setOpen(false)}>SV<span>.</span></a>
        <button className="menu" ref={toggle} aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="nav" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav">
          {pages.map(name => {
            const id = name.toLowerCase();
            return <a href={"#" + id} key={id} aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}>{name}</a>;
          })}
        </nav>
        <a className="pill talk" href="#contact" onClick={() => setOpen(false)}>Let's talk <ArrowUpRight size={17} /></a>
      </div>
    </header>
  );
}
