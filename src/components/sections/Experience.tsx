import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experience } from "@/config/portfolio";
import { Sparkles } from "lucide-react";

const Experience = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const hasExperience = experience.length > 0;

  return (
    <section id="experience" className="relative min-h-screen px-4 py-24">
      {/* Background elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute left-0 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-accent/5 blur-3xl"
          animate={{ x: [-20, 20, -20] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <div ref={ref} className="relative z-10 mx-auto max-w-4xl">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 font-display text-4xl font-bold sm:text-5xl">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            My professional journey and accomplishments
          </p>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-primary to-accent" />
        </motion.div>

        {hasExperience ? (
          /* Timeline */
          <div className="relative">
            {/* Timeline Line */}
            <div
              className="absolute left-8 top-0 h-full w-0.5 bg-gradient-to-b from-primary via-accent to-primary/20 md:left-1/2 md:-translate-x-1/2"
              style={{
                boxShadow: "0 0 10px hsl(270 91% 65% / 0.5)",
              }}
            />

            {/* Experience Items */}
            {experience.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative mb-12 pl-20 md:w-1/2 md:pl-0 ${
                  index % 2 === 0 ? "md:pr-12" : "md:ml-auto md:pl-12"
                }`}
              >
                {/* Timeline Dot */}
                <div
                  className="absolute left-6 top-2 h-4 w-4 rounded-full border-4 border-primary bg-background md:left-auto md:right-auto"
                  style={{
                    boxShadow: "0 0 15px hsl(270 91% 65% / 0.6)",
                    [index % 2 === 0 ? "right" : "left"]: "-8px",
                  }}
                />

                {/* Content Card */}
                <div className="glass rounded-xl p-6">
                  <span className="text-sm text-primary">{exp.duration}</span>
                  <h3 className="mt-1 text-xl font-bold text-foreground">
                    {exp.role}
                  </h3>
                  <p className="text-muted-foreground">{exp.company}</p>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {exp.description}
                  </p>
                  {exp.highlights && (
                    <ul className="mt-3 space-y-1">
                      {exp.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-primary" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          /* Coming Soon State */
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center"
          >
            <div className="glass mx-auto max-w-lg rounded-2xl p-12">
              <motion.div
                animate={{
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="mb-6 inline-block"
              >
                <Sparkles className="h-16 w-16 text-primary" />
              </motion.div>
              <h3 className="mb-4 text-2xl font-bold text-foreground">
                Coming Soon
              </h3>
              <p className="text-muted-foreground">
                Currently focusing on building amazing projects and gaining experience.
                This section will be updated as my professional journey unfolds.
              </p>
              <div className="mt-6 flex justify-center gap-2">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="h-2 w-2 rounded-full bg-primary"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Experience;
