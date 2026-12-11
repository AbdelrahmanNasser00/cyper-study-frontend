import { Link, useLocation } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  HelpCircle,
  Lock,
  Mail,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";

const PAGE_CONTENT = {
  "/faq": {
    badge: "Knowledge Base",
    title: "Frequently Asked Questions",
    subtitle:
      "Everything you need to know about courses, certificates, enrollments, and teaching on Cyber Study.",
    icon: HelpCircle,
    faqs: [
      {
        q: "How long do I have access to an enrolled course?",
        a: "Once you enroll in a course on Cyber Study, you receive unlimited lifetime access to all video lessons, course notes, and future updates across desktop and mobile.",
      },
      {
        q: "How do I earn and verify my Certificate of Completion?",
        a: "Complete every lesson in an enrolled course to reach 100% progress. Your personalized certificate with a unique verification ID becomes immediately available in your Student Dashboard and can be printed or saved as a PDF.",
      },
      {
        q: "Which payment methods and discount coupons are supported?",
        a: "We support secure checkout via Stripe and PayPal, as well as instructor-issued promotional coupon codes applied directly in your shopping cart.",
      },
      {
        q: "How can I become an instructor on Cyber Study?",
        a: "Register an instructor account or reach out via our Instructor Application page. Once signed in, your Instructor Studio lets you publish courses, manage video curricula, track earnings, and create discount coupons.",
      },
    ],
  },
  "/terms": {
    badge: "Legal",
    title: "Terms of Service",
    subtitle:
      "Clear, transparent terms governing your use of the Cyber Study learning platform.",
    icon: ShieldCheck,
    sections: [
      {
        heading: "1. Account & Enrollment License",
        body: "When you enroll in a course on Cyber Study, you receive a personal, non-transferable license to stream and view course materials for educational purposes. Sharing account credentials or redistributing video content is prohibited.",
      },
      {
        heading: "2. Instructor Content & Ownership",
        body: "Instructors retain ownership of the educational content they upload while granting Cyber Study the right to deliver that content to enrolled learners and display course metadata across our catalog.",
      },
      {
        heading: "3. Payments, Pricing & Refunds",
        body: "Course pricing, promotional coupons, and checkout totals are displayed prior to purchase completion. Eligible refund or billing inquiries can be submitted directly through our support team.",
      },
      {
        heading: "4. Community Standards",
        body: "Reviews, ratings, and profile content must remain respectful, constructive, and accurate. Cyber Study reserves the right to remove abusive content or suspend accounts violating platform integrity.",
      },
    ],
  },
  "/privacy": {
    badge: "Privacy & Security",
    title: "Privacy Policy",
    subtitle:
      "How Cyber Study protects your personal data, learning history, and account security.",
    icon: Lock,
    sections: [
      {
        heading: "1. Information We Collect",
        body: "We collect only the information needed to deliver your learning experience: your name, email address, optional profile photo and bio, course enrollments, lesson progress, and earned certificates.",
      },
      {
        heading: "2. Payment Security",
        body: "Payment transactions are processed directly by trusted PCI-compliant payment providers (Stripe and PayPal). Cyber Study never stores raw credit card numbers on our servers.",
      },
      {
        heading: "3. How Your Data Is Used",
        body: "We use your learning progress strictly to synchronize lessons across sessions, issue verified completion certificates, and display aggregate course analytics to your enrolled instructors.",
      },
      {
        heading: "4. Your Account Controls",
        body: "You can update your personal profile details, profile picture, and account password at any time from your Account Settings page.",
      },
    ],
  },
  "/contact": {
    badge: "Get in Touch",
    title: "Contact & Learner Support",
    subtitle:
      "Have a question about an order, a course, or teaching with us? Our team is ready to help.",
    icon: Mail,
    isContact: true,
  },
  "/help": {
    badge: "Help Center",
    title: "Help & Support Center",
    subtitle:
      "Quick answers and direct support channels for learners and instructors.",
    icon: MessageSquare,
    isContact: true,
  },
};

export default function InfoPage() {
  const { pathname } = useLocation();
  const data = PAGE_CONTENT[pathname] || PAGE_CONTENT["/help"];
  const Icon = data.icon;

  return (
    <div className="py-16 md:py-24">
      <div className="container max-w-4xl">
        <div className="rounded-3xl border bg-card p-8 md:p-12 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <span className="size-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <Icon className="size-5" />
            </span>
            <Badge variant="secondary">{data.badge}</Badge>
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-3">
            {data.title}
          </h1>
          <p className="text-muted-foreground text-base md:text-lg mb-10">
            {data.subtitle}
          </p>

          {data.faqs && (
            <Accordion type="single" collapsible className="w-full space-y-3">
              {data.faqs.map((item, idx) => (
                <AccordionItem
                  key={idx}
                  value={`faq-${idx}`}
                  className="border rounded-xl px-5 bg-background/60"
                >
                  <AccordionTrigger className="text-left font-semibold hover:no-underline">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          )}

          {data.sections && (
            <div className="space-y-6">
              {data.sections.map((sec) => (
                <div
                  key={sec.heading}
                  className="rounded-2xl border bg-background/50 p-6"
                >
                  <h2 className="text-lg font-bold mb-2">{sec.heading}</h2>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    {sec.body}
                  </p>
                </div>
              ))}
            </div>
          )}

          {data.isContact && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl border bg-background/60 p-6 flex flex-col justify-between">
                <div>
                  <h2 className="text-lg font-bold mb-2">Direct Email Support</h2>
                  <p className="text-sm text-muted-foreground mb-6">
                    Reach out regarding billing, account recovery, or technical
                    course issues. We respond within 24 hours.
                  </p>
                </div>
                <Button asChild variant="outline" className="w-fit">
                  <a href="mailto:support@cyberstudy.edu">
                    <Mail className="size-4" />
                    support@cyberstudy.edu
                  </a>
                </Button>
              </div>

              <div className="rounded-2xl border bg-background/60 p-6 flex flex-col justify-between">
                <div>
                  <h2 className="text-lg font-bold mb-2">
                    Teach or Partner With Us
                  </h2>
                  <p className="text-sm text-muted-foreground mb-6">
                    Want to launch a course or collaborate with Cyber Study?
                    Submit a direct message via our Join Us portal.
                  </p>
                </div>
                <Button asChild className="w-fit">
                  <Link to="/join">
                    Open Contact Form
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </div>
          )}

          <div className="mt-10 pt-8 border-t flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              Ready to keep learning? Explore our full course catalog.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="outline" size="sm">
                <Link to="/faq">FAQs</Link>
              </Button>
              <Button asChild size="sm">
                <Link to="/courses">
                  Browse Courses
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
