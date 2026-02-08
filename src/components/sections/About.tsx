import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { personalInfo } from "@/config/portfolio";
import TiltCard from "@/components/TiltCard";
import Parallax from "@/components/Parallax";

const About = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative min-h-screen px-4 py-24">
      {/* Parallax Background Elements */}
      <Parallax speed={0.3} className="absolute left-10 top-20">
        <div className="h-32 w-32 rounded-full bg-primary/5 blur-2xl" />
      </Parallax>
      <Parallax speed={-0.2} className="absolute bottom-20 right-10">
        <div className="h-40 w-40 rounded-full bg-accent/5 blur-2xl" />
      </Parallax>

      <div ref={ref} className="relative z-10 mx-auto max-w-5xl">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 font-display text-4xl font-bold sm:text-5xl">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="mx-auto h-1 w-20 rounded-full bg-gradient-to-r from-primary to-accent" />
        </motion.div>

        {/* About Card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <TiltCard className="mx-auto max-w-3xl">
            <div className="gradient-border glass rounded-2xl p-8 sm:p-12">
              <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
                <TypewriterText text={personalInfo.bio} delay={0.5} isInView={isInView} />
              </div>

              {/* Quick Info */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 2, duration: 0.6 }}
                className="mt-8 flex flex-wrap gap-4"
              >
                {[
                  { label: "Location", value: personalInfo.location },
                  { label: "Focus", value: "Full Stack & AI" },
                  { label: "Status", value: "Open to opportunities" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg bg-muted/50 px-4 py-2"
                  >
                    <span className="text-sm text-muted-foreground">{item.label}: </span>
                    <span className="font-medium text-foreground">{item.value}</span>
                  </div>
                ))}
              </motion.div>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
};

// Typewriter effect component
const TypewriterText = ({ text, delay, isInView }: { text: string; delay: number; isInView: boolean }) => {
  const words = text.split(" ");

  return (
    <p>
      {words.map((word, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, filter: "blur(4px)" }}
          animate={isInView ? { opacity: 1, filter: "blur(0px)" } : {}}
          transition={{
            duration: 0.3,
            delay: delay + index * 0.05,
          }}
          className="inline-block"
        >
          {word}&nbsp;
        </motion.span>
      ))}
    </p>
  );
};

export default About;
