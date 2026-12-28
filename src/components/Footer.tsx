import { Github, Instagram, Linkedin, Mail, Youtube } from "lucide-react";

const quickLinks = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/vinodbavage/", icon: Linkedin },
  { label: "GitHub", href: "https://github.com/vinodbavage31", icon: Github },
  { label: "Instagram", href: "https://www.instagram.com/vinodbavage/", icon: Instagram },
  { label: "YouTube", href: "https://www.youtube.com/@vb_Playzz", icon: Youtube },
  { label: "Email", href: "mailto:bavagevinod604@gmail.com", icon: Mail },
];

const Footer = () => (
  <footer className="site-footer">
    <div className="section-container py-12 md:py-16">
      <div className="grid gap-10 md:grid-cols-[1.1fr_0.8fr_1.1fr]">
        <div>
          <a href="#home" className="brand-mark inline-block">VB<span>.</span></a>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            AI Engineer at Accelyzei Technologies and builder of VinTech Solutions.
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Outside engineering, I livestream and play games on YouTube.
          </p>
        </div>

        <div>
          <h2 className="eyebrow mb-4">Explore</h2>
          <ul className="grid grid-cols-2 gap-3">
            {quickLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className="footer-link">{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="eyebrow mb-4">Find me elsewhere</h2>
          <div className="flex flex-wrap gap-2">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="footer-social"
                aria-label={label}
              >
                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12 flex flex-col gap-3 border-t border-border pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Vinod Bavage. All rights reserved.</span>
        <a href="mailto:bavagevinod604@gmail.com" className="footer-link">bavagevinod604@gmail.com</a>
      </div>
    </div>
  </footer>
);

export default Footer;