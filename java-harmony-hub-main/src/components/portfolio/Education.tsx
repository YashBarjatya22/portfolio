import { motion } from "framer-motion";
import { BookOpen, Briefcase } from "lucide-react";

const Education = () => {
  const education = [
    {
      type: "education",
      title: "Master of Computer Applications (MCA)",
      institution: "Currently Pursuing",
      period: "2023 - Present",
      description: "Focus on advanced software development, database management, and system design",
      highlights: [
        "Database Management Systems (DBMS)",
        "Networking & Distributed Systems",
        "Software Engineering Principles",
        "Data Structures & Algorithms",
      ],
    },
    {
      type: "experience",
      title: "Full Stack Development",
      institution: "Academic Projects & Self-Learning",
      period: "2023 - Present",
      description: "Hands-on experience building end-to-end applications with modern technologies",
      highlights: [
        "Smart Home Automation System",
        "E-commerce Web Applications",
        "Real-time Data Dashboards",
        "API Development & Integration",
      ],
    },
  ];

  return (
    <section id="education" className="py-32 bg-background">
      <div className="container px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4 font-body">
            Background
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-medium text-foreground">
            Education & Experience
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {education.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative pb-12 last:pb-0"
            >
              {index !== education.length - 1 && (
                <div className="absolute left-6 top-16 bottom-0 w-px bg-border" />
              )}

              <div className="flex gap-6">
                <div className="relative flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-card border-2 border-primary flex items-center justify-center relative z-10">
                    {item.type === "education" ? (
                      <BookOpen className="w-5 h-5 text-primary" />
                    ) : (
                      <Briefcase className="w-5 h-5 text-primary" />
                    )}
                  </div>
                </div>

                <div className="flex-grow">
                  <div className="bg-card rounded-sm border border-border p-8 hover:border-primary/50 transition-colors">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-3">
                      <h3 className="font-display text-2xl font-medium text-foreground">
                        {item.title}
                      </h3>
                      <span className="text-sm text-primary font-body tracking-wide">
                        {item.period}
                      </span>
                    </div>

                    <p className="text-muted-foreground font-body text-sm mb-4">
                      {item.institution}
                    </p>

                    <p className="text-muted-foreground font-body font-light leading-relaxed mb-6">
                      {item.description}
                    </p>

                    <div className="grid grid-cols-2 gap-3">
                      {item.highlights.map((highlight, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2 text-sm text-muted-foreground font-body"
                        >
                          <span className="text-primary mt-1">•</span>
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Skills Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="mt-24 pt-16 border-t border-border"
        >
          <h3 className="font-display text-2xl font-medium text-foreground mb-8 text-center">
            Additional Skills & Tools
          </h3>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h4 className="text-primary font-body font-medium text-sm tracking-[0.2em] uppercase mb-4">
                Development Tools
              </h4>
              <div className="space-y-3">
                {["Git & GitHub", "VS Code", "IntelliJ IDEA", "MySQL Workbench"].map(
                  (tool, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 text-muted-foreground font-body"
                    >
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <span>{tool}</span>
                    </div>
                  )
                )}
              </div>
            </div>

            <div>
              <h4 className="text-primary font-body font-medium text-sm tracking-[0.2em] uppercase mb-4">
                Soft Skills
              </h4>
              <div className="space-y-3">
                {[
                  "Problem Solving",
                  "Logical Thinking",
                  "Clean Code Practices",
                  "Collaborative Work",
                ].map((skill, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 text-muted-foreground font-body"
                  >
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
