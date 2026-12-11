import { Link } from "react-router-dom";
import { CATEGORIES } from "@/utils/constants";
import BrandLogo from "./BrandLogo";
import { Globe, Mail, ShieldCheck, Sparkles } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t bg-card/70 text-card-foreground mt-auto">
      <div className="container py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-border/70">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo />
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              Empowering ambitious learners and creators with structured,
              industry-grade courses in software, data, cybersecurity, and
              creative disciplines.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 rounded-full border bg-background px-3 py-1">
                <ShieldCheck className="size-3.5 text-primary" />
                Verified Certificates
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border bg-background px-3 py-1">
                <Globe className="size-3.5 text-cyan-500" />
                Lifetime Access
              </span>
            </div>
          </div>

          {/* Platform Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold tracking-wide">Platform</h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link
                  to="/courses"
                  className="hover:text-primary transition-colors"
                >
                  Explore Courses
                </Link>
              </li>
              <li>
                <Link
                  to="/categories"
                  className="hover:text-primary transition-colors"
                >
                  All Categories
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-primary transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/join"
                  className="hover:text-primary transition-colors inline-flex items-center gap-1"
                >
                  Teach With Us
                  <Sparkles className="size-3 text-amber-500" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Top Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold tracking-wide">
              Top Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {CATEGORIES.slice(0, 5).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/categories/${encodeURIComponent(cat.slug)}`}
                    className="hover:text-primary transition-colors"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Legal */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold tracking-wide">
              Resources & Support
            </h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link
                  to="/help"
                  className="hover:text-primary transition-colors"
                >
                  Help Center
                </Link>
              </li>
              <li>
                <Link
                  to="/faq"
                  className="hover:text-primary transition-colors"
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-primary transition-colors"
                >
                  Contact Support
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="hover:text-primary transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy"
                  className="hover:text-primary transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} Cyber Study. All rights reserved.
          </p>
          <a
            href="mailto:support@cyberstudy.edu"
            className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
          >
            <Mail className="size-3.5" />
            support@cyberstudy.edu
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
