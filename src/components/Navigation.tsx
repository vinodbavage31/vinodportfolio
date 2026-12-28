import { useState } from "react";
import { Github, Linkedin, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/vinodbavage/", icon: Linkedin },
  { label: "GitHub", href: "https://github.com/vinodbavage31", icon: Github },
];

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav className="site-nav" aria-label="Main navigation">
      <div className="section-container flex h-[4.5rem] items-center justify-between gap-5">
        <a href="#home" onClick={closeMenu} className="brand-mark" aria-label="Vinod Bavage, home">
          VB<span>.</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="nav-link">
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          {socials.map(({ label, href, icon: Icon }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="icon-link" aria-label={label}>
              <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
          ))}
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMobileMenuOpen((open) => !open)}
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {isMobileMenuOpen && (
        <div id="mobile-navigation" className="border-t border-border bg-background md:hidden">
          <div className="section-container flex flex-col gap-1 py-3">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`} onClick={closeMenu} className="mobile-nav-link">
                {item.label}
              </a>
            ))}
            <div className="flex gap-2 border-t border-border pt-3">
              {socials.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="icon-link" aria-label={label}>
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;