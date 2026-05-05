import Link from "next/link";
import { Globe, Mail, ExternalLink } from "lucide-react";
import { SITE_NAME, NAV_LINKS, SOCIAL_LINKS } from "@/lib/constants";
import GradientText from "@/components/ui/GradientText";

const socialIcons = [
  { icon: Globe, href: SOCIAL_LINKS.instagram, label: "Instagram" },
  { icon: Mail, href: SOCIAL_LINKS.twitter, label: "Twitter" },
  { icon: ExternalLink, href: SOCIAL_LINKS.github, label: "GitHub" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <GradientText as="h3" className="text-lg font-heading font-bold">
              {SITE_NAME}
            </GradientText>
            <p className="mt-2 text-sm text-white/50 max-w-xs">
              Premium streetwear and accessories for the modern era.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold text-white/70 mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm font-semibold text-white/70 mb-3">Follow Us</h4>
            <div className="flex gap-3">
              {socialIcons.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg glass text-white/50 hover:text-white transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 text-center text-xs text-white/30">
          &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
