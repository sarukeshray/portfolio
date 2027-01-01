import { useState, type CSSProperties } from "react";
import { ArrowUpRight, ChevronRight, Dumbbell, MapPin, ScanLine, ShieldCheck, Utensils } from "lucide-react";
import { projects } from "@/config/portfolio";

function RoadDiagram() {
  const [surface, setSurface] = useState(0);
  const examples = ["Pothole", "Crack", "Clear"];
  return <>
    <div className="scanner"><ScanLine size={34}/><span>Road scan</span></div>
    <div className="readout">
      <small><MapPin size={16}/> Road Health Index · Example</small>
      <div className="scale"><i style={{left: [9,44,95][surface] + "%"}}/></div>
      <div className="legend"><span>Damaged</span><span>Clear</span></div>
      <div className="range">{examples.map((name,i) =>
        <button key={name} onClick={() => setSurface(i)} aria-pressed={surface === i}>{name}</button>)}</div>
    </div>
  </>;
}

function LiftingChart() {
  const history = [40,45,45,50,55,55,60];
  const [selected, select] = useState(history.length - 1);
  return <div className="readout">
    <small><Dumbbell size={17}/> Bench press · Example log</small>
    <strong aria-live="polite">{history[selected]} kg <em>Week {selected + 1}</em></strong>
    <div className="bars">
      {history.map((weight,i) => (
        <button key={i} aria-label={`Week ${i + 1}, ${weight} kg`} aria-pressed={selected === i}
          onClick={() => select(i)}>
          <i style={{height: (weight - 20) * 2 + "%", transitionDelay: i * 55 + "ms"}}/>{i+1}
        </button>
      ))}
    </div>
  </div>;
}

function NutritionChart() {
  const [weekly, setWeekly] = useState(false);
  return <div className="readout">
    <small><Utensils size={16}/> Example calorie budget</small>
    <div className="balance" aria-live="polite">
      <div className="ring" style={{ "--fill": weekly ? "61%" : "75%" } as CSSProperties}>{weekly ? "61%" : "75%"}</div>
      <div><strong>{weekly ? "8,540" : "1,500"}</strong>of {weekly ? "14,000" : "2,000"} kcal</div>
    </div>
    <div className="range">{["Day","Week"].map((name,i) =>
      <button key={name} onClick={() => setWeekly(i===1)} aria-pressed={weekly === (i===1)}>{name}</button>)}</div>
  </div>;
}

function ReviewDiagram() {
  const [selected, select] = useState(0);
  const steps = [
    ["Proposal", "Screen the proposed work for risks before approval."],
    ["Construction", "Track the work in progress and flag issues for review."],
    ["Handover", "Check the completed work before signing off."],
  ];
  return <div className="readout review">
    <small><ShieldCheck size={17}/> Public works review</small>
    {steps.map(([name, detail], i) =>
      <button key={name} onClick={() => select(i)} aria-expanded={selected === i}>
        <span>0{i+1} &nbsp; {name} <ChevronRight size={16}/></span>
        {selected === i && <span>{detail}</span>}
      </button>
    )}
  </div>;
}

const diagrams = { road: RoadDiagram, gym: LiftingChart, food: NutritionChart, city: ReviewDiagram };

export default function Projects() {
  return <section id="projects" className="frame">
    <h2 className="reveal">Selected projects<span>.</span></h2>
    {projects.map((project, index) => {
      const Diagram = diagrams[project.image];
      return (
        <article key={project.repo} className="project split" style={{ "--tint": project.accent } as CSSProperties}>
          <div className="project-copy reveal">
            <div className="micro category">0{index+1} <i/> {project.category}</div>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <ul className="stack">{project.stack.map(tech => <li key={tech}>{tech}</li>)}</ul>
            <a className="text-link" href={"https://github.com/sarukeshray/" + project.repo}
              aria-label={"View " + project.name + " on GitHub"} rel="noopener noreferrer" target="_blank">
              View on GitHub <ArrowUpRight size={19}/>
            </a>
          </div>
          <div className={"depth visual " + project.image}>
            <div className="tilt">
              <div className="photo"><img loading="lazy" decoding="async" src={"/" + project.image + ".webp"} alt="" /></div>
              <Diagram/>
            </div>
          </div>
        </article>
      );
    })}
  </section>;
}
