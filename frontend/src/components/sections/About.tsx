import { ArrowUpRight, MapPin } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="frame chapter split">
      <div className="portrait depth">
        <div className="portrait-card tilt">
          <img src="/portrait.webp" width="540" height="540" loading="lazy" alt="Sarukesh Vairam" />
          <div className="engraving" aria-hidden="true">SV.</div>
          <span className="location micro"><MapPin size={15}/> Puducherry, India</span>
        </div>
      </div>
      <div className="reveal">
        <h2>About me<span>.</span></h2>
        <p className="lead">I build software for the things I do every day, from planning a workout to finding a safer road home.</p>
        <p>I'm studying Information Technology at Sri Manakula Vinayagar Engineering College in Puducherry. I work across Android, full-stack development and machine learning, with a particular interest in computer vision that runs on a phone.</p>
        <p>I graduate in 2028 and I'm looking for a software engineering or AI internship.</p>
        <a className="text-link" href="/Sarukesh_resume.pdf" target="_blank" rel="noopener noreferrer">View résumé <ArrowUpRight size={17}/></a>
      </div>
    </section>
  );
}
