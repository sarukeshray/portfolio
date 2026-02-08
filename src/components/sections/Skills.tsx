import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skills } from "@/config/portfolio";
import TiltCard from "@/components/TiltCard";

const skillIcons: Record<string, string> = {
  python: "🐍",
  java: "☕",
  c: "⚙️",
  mongodb: "🍃",
  express: "🚂",
  react: "⚛️",
  nodejs: "💚",
  ml: "🤖",
  tensorflow: "🧠",
  datascience: "📊",
};

const Skills = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const categories = [
    { title: "Languages", skills: skills.languages, delay: 0 },
    { title: "Web Development", skills: skills.webDev, delay: 0.2 },
    { title: "AI & Machine Learning", skills: skills.aiml, delay: 0.4 },
  ];

  return (
    <section id="skills" className="relative min-h-screen px-4 py-24">
      {/* Background elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-primary/5 blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-accent/5 blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 0.3, 0.5] }}
          transition={{ duration: 8, repeat: Infinity }}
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
            Tech <span className="text-gradient">Stack</span>
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            The technologies I use to bring ideas to life
          </p>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-primary to-accent" />
        </motion.div>

        {/* Skills Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {categories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: category.delay }}
            >
              <h3 className="mb-6 text-center text-xl font-semibold text-foreground">
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{
                      duration: 0.5,
                      delay: category.delay + skillIndex * 0.1,
                    }}
                  >
                    <TiltCard intensity={10}>
                      <div className="glass group rounded-xl p-4 transition-all hover:bg-muted/30">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{skillIcons[skill.icon] || "💻"}</span>
                          <div className="flex-1">
                            <div className="mb-2 flex items-center justify-between">
                              <span className="font-medium text-foreground">
                                {skill.name}
                              </span>
                              <span className="text-sm text-muted-foreground">
                                {skill.level}%
                              </span>
                            </div>
                            <div className="h-2 overflow-hidden rounded-full bg-muted">
                              <motion.div
                                className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                                initial={{ width: 0 }}
                                animate={isInView ? { width: `${skill.level}%` } : {}}
                                transition={{
                                  duration: 1,
                                  delay: category.delay + skillIndex * 0.1 + 0.3,
                                  ease: "easeOut",
                                }}
                                style={{
                                  boxShadow: "0 0 10px hsl(270 91% 65% / 0.5)",
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </TiltCard>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
