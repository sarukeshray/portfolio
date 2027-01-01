import { ArrowDown, ArrowDownRight, Download, Pause, Play } from "lucide-react";
import { contacts } from "@/config/portfolio";

export default function Hero({ paused, toggle }: { paused: boolean; toggle: () => void }) {
  return (
    <section id="home" aria-label="Introduction">
      <div className="sky" aria-hidden="true" />
      <div className="stars" aria-hidden="true">
        {Array.from({length: 58}, (_, i) => (
          <i key={i} style={{left: (i * 73.7 % 100) + "%", top: (i * i * 13.19 % 76) + "%",
            animationDelay: -i * 2.72 + "s", animationDuration: 8 + i % 9 + "s"}} />
        ))}
        <b />
      </div>
      <div className="flight" aria-hidden="true">
        <img src="/astronaut.webp" alt="" />
      </div>
      <div className="frame intro">
        <div className="status micro"><i /> Available for internships</div>
        <h1>Sarukesh<br />Vairam<span>.</span></h1>
        <p>Software Developer <span>/</span> ML Enthusiast</p>
        <div className="actions">
          <a className="pill primary" href="#projects">View projects <ArrowDownRight size={19} /></a>
          <a className="pill" href="/Sarukesh_resume.pdf" download>Résumé <Download size={17} /></a>
        </div>
      </div>
      <div className="flight-deck frame">
        <div className="socials">
          {contacts.slice(0, 3).map(({ label, icon: Icon, href }) => (
            <a key={label} aria-label={label} href={href} target={href.startsWith("https") ? "_blank" : undefined}
              rel="noopener noreferrer"><Icon size={21} /></a>
          ))}
        </div>
        <a className="explore micro" href="#about"><ArrowDown size={17} />Scroll to explore</a>
        <button className="motion" onClick={toggle} aria-label={paused ? "Play animations" : "Pause animations"}
          title={paused ? "Play animations" : "Pause animations"}>
          {paused ? <Play size={15}/> : <Pause size={15}/>}
        </button>
      </div>
    </section>
  );
}
