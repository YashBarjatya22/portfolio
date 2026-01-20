import { Github, Linkedin, Mail } from "lucide-react";

const socialLinks = [
  { icon: Mail, href: "mailto:yashbarjatya22sep@gmail.com", label: "Email" },
  { icon: Github, href: "https://github.com/YashBarjatya22", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/yashbarjatya", label: "LinkedIn" },
];

const Footer = () => {
  return (
    <footer className="py-12 bg-card border-t border-border">
      <div className="container px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <a href="#" className="font-display text-xl font-medium text-foreground">
              YB<span className="text-primary">.</span>
            </a>
            <p className="text-muted-foreground text-sm font-body mt-2">
              © {new Date().getFullYear()} Yash Barjatya. All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-sm bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-secondary/80 transition-colors"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
