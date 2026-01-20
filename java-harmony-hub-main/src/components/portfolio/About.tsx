import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="py-32 bg-card">
      <div className="container px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4 font-body">
              About Me
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-medium mb-8 text-foreground">
              Turning ideas into
              <span className="text-gradient block">digital reality</span>
            </h2>
            <div className="space-y-6 text-muted-foreground font-body font-light leading-relaxed">
              <p>
                I'm an MCA student with a strong foundation in Java, SQL, DBMS, 
                and Web Development. My focus is on building clean, scalable solutions 
                that solve real problems—not just theory.
              </p>
              <p>
                My expertise spans full-stack development with React, Tailwind CSS, 
                and backend technologies like JDBC and API design. I have hands-on 
                experience from academic projects to personal implementations, including 
                Smart Home Automation systems, E-commerce applications, and data-driven dashboards.
              </p>
              <p>
                I believe in practical learning and consistent problem-solving. 
                I'm actively seeking internship opportunities where I can contribute 
                meaningful work and grow my technical expertise in real-world environments.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-secondary rounded-sm overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto mb-4">
                    <span className="font-display text-4xl text-primary">YB</span>
                  </div>
                  <p className="text-muted-foreground text-sm font-body">
                    Your photo here
                  </p>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border border-primary/30 rounded-sm" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/5 rounded-sm" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
