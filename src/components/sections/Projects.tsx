import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { projects, socialLinks } from "@/config/portfolio";
import TiltCard from "@/components/TiltCard";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="relative min-h-screen px-4 py-24">
      {/* Background elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute right-0 top-0 h-96 w-96 rounded-full bg-gradient-to-br from-primary/10 to-transparent blur-3xl"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div ref={ref} className="relative z-10 mx-auto max-w-6xl">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 font-display text-4xl font-bold sm:text-5xl">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            A showcase of my best work and contributions
          </p>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-primary to-accent" />
        </motion.div>

        {/* Projects Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {projects.filter(p => p.featured).map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <TiltCard className="h-full">
                <div className="glass gradient-border flex h-full flex-col rounded-2xl p-6 sm:p-8">
                  {/* Project Header */}
                  <div className="mb-4 flex items-start justify-between">
                    <h3 className="font-display text-2xl font-bold text-foreground">
                      {project.title}
                    </h3>
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg bg-muted/50 p-2 transition-colors hover:bg-primary/20"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Github className="h-5 w-5" />
                    </motion.a>
                  </div>

                  {/* Description */}
                  <p className="mb-6 flex-1 text-muted-foreground">
                    {project.description}
                  </p>

                  {/* Impact Badge */}
                  <div className="mb-4">
                    <span
                      className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary"
                      style={{
                        boxShadow: "0 0 15px hsl(270 91% 65% / 0.2)",
                      }}
                    >
                      ✨ {project.impact}
                    </span>
                  </div>

                  {/* Tech Stack */}
                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-muted px-3 py-1 text-sm text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground transition-all hover:opacity-90">
                      <span>Contribute on GitHub</span>
                      <ExternalLink className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </motion.a>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* View All Projects */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <motion.a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button variant="outline" size="lg" className="gap-2">
              <Github className="h-5 w-5" />
              View All Projects on GitHub
            </Button>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
