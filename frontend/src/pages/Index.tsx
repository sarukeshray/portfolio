import { useEffect, useState } from "react";
import { ArrowUp, ArrowUpRight, Code2, Trophy } from "lucide-react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import { useScene } from "@/components/Scene";

export default function Index() {
  const [paused, setPaused] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  useScene(paused);
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPaused(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <div className={paused ? "site paused" : "site"}>
      <Navbar />
      <main>
        <Hero paused={paused} toggle={() => setPaused(!paused)}/>
        <About />
        <Projects />
        <section id="experience" className="frame chapter">
          <canvas className="earth" aria-hidden="true" width="1024" height="1024" />
          <h2 className="reveal">Experience<span>.</span></h2>
        </section>
        <section id="achievements" className="frame chapter">
          <h2 className="reveal">Achievements<span>.</span></h2>
          {[
            ["IIT Madras & VIT Vellore", "National-level hackathon finalist"],
            ["St. Joseph’s", "Hackathon finalist"],
          ].map(([venue, distinction]) => (
            <div className="award reveal" key={venue}>
              <Trophy/><h3>{venue}</h3><p>{distinction}</p>
            </div>
          ))}
          <a className="award reveal" href="https://leetcode.com/u/Sarukesh_ray2912/" target="_blank" rel="noopener noreferrer">
            <Code2/><h3>LeetCode <ArrowUpRight size={21}/></h3><p>100+ problems solved</p>
          </a>
        </section>
        <Contact />
      </main>
      <footer className="frame">
        <span>© {new Date().getFullYear()} Sarukesh Vairam</span>
        <a href="#home">Back to top <ArrowUp size={16}/></a>
      </footer>
    </div>
  );
}
