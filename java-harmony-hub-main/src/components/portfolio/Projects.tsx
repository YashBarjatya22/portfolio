import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Smart Home Automation System",
    category: "Full Stack Project",
    description: "Database-driven web application for controlling and monitoring smart home devices with real-time status updates and scheduling features.",
    tags: ["Java", "SQL", "MySQL", "JDBC", "HTML/CSS", "JavaScript"],
  },
  {
    id: 2,
    title: "E-Shop Explorer",
    category: "E-Commerce Web App",
    description: "Modern e-commerce platform with product listings, cart functionality, user authentication, and order management system.",
    tags: ["React", "Tailwind CSS", "JavaScript", "Backend API", "DBMS"],
  },
  {
    id: 3,
    title: "Data-Fetching Dashboard",
    category: "React Application",
    description: "Dynamic dashboard that fetches and visualizes real-time data from APIs with filtering, sorting, and responsive UI design.",
    tags: ["React", "APIs", "Tailwind CSS", "Data Visualization", "JavaScript"],
  },
  {
    id: 4,
    title: "Portfolio Website",
    category: "Personal Project",
    description: "Clean and minimal portfolio showcasing skills, projects, and experience. Built with React, TypeScript, and modern web standards.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Vite", "Framer Motion"],
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-32 bg-background">
      <div className="container px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4 font-body">
            Portfolio
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-medium text-foreground">
            Selected Works
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative bg-card rounded-sm overflow-hidden border border-border hover:border-primary/50 transition-colors"
            >
              <div className="aspect-[16/10] bg-secondary relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display text-6xl text-primary/20">
                    {String(project.id).padStart(2, '0')}
                  </span>
                </div>
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-primary/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex items-center gap-2 text-primary-foreground font-body font-medium">
                    <span>View Project</span>
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
              </div>

              <div className="p-8">
                <p className="text-primary text-xs tracking-[0.2em] uppercase mb-2 font-body">
                  {project.category}
                </p>
                <h3 className="font-display text-2xl font-medium text-foreground mb-3">
                  {project.title}
                </h3>
                <p className="text-muted-foreground font-body font-light text-sm mb-6 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-body bg-secondary text-muted-foreground rounded-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
