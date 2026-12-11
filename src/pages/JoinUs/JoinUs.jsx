import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import {
  Award,
  BarChart3,
  CheckCircle2,
  Globe,
  Send,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const PERKS = [
  {
    icon: Globe,
    title: "Global Learner Reach",
    desc: "Publish once and reach students learning across every timezone.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Revenue & Analytics",
    desc: "Monitor enrollments, completion rates, reviews, and monthly earnings.",
  },
  {
    icon: Award,
    title: "Flexible Promotional Coupons",
    desc: "Create custom discount codes and launch campaigns whenever you choose.",
  },
];

function JoinUs() {
  const [form, setForm] = useState({ fullName: "", email: "", subject: "" });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim() || !form.subject.trim()) {
      toast.error("Please complete all fields before sending");
      return;
    }

    const mailtoLink = `mailto:abdoa7med.1248@gmail.com?subject=${encodeURIComponent(
      "Join Us Form Submission — Cyber Study"
    )}&body=${encodeURIComponent(
      `Full Name: ${form.fullName}\nEmail: ${form.email}\n\nMessage:\n${form.subject}`
    )}`;

    toast.success("Opening your email client with your inquiry...");
    window.location.href = mailtoLink;
    setForm({ fullName: "", email: "", subject: "" });
  };

  return (
    <div className="py-14 md:py-20">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border bg-primary/10 text-primary px-3.5 py-1 text-xs font-semibold">
              <Sparkles className="size-3.5" />
              Teach on Cyber Study
            </div>

            <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight text-foreground">
              Join Our Expert Instructor Community
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Share your passion and technical craft with thousands of learners.
              Send us your topic proposal or create an instructor account right
              away to access the Instructor Studio.
            </p>

            <div className="space-y-4 pt-2">
              {PERKS.map((perk) => {
                const Icon = perk.icon;
                return (
                  <div
                    key={perk.title}
                    className="flex items-start gap-4 p-4 rounded-2xl border bg-card shadow-2xs"
                  >
                    <div className="size-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <Icon className="size-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-base">
                        {perk.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-0.5">
                        {perk.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-sm font-medium">
                <CheckCircle2 className="size-4 text-primary shrink-0" />
                <span>Ready to build your first course immediately?</span>
              </div>
              <Button asChild size="sm" variant="outline">
                <Link to="/register">Create Instructor Account</Link>
              </Button>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border bg-card p-6 sm:p-9 shadow-sm">
              <h2 className="font-display font-bold text-2xl mb-1.5">
                Send an Application or Inquiry
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                Tell us about your background, proposed course topic, or
                partnership question.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    type="text"
                    name="fullName"
                    placeholder="e.g. Sarah Jenkins"
                    value={form.fullName}
                    onChange={handleChange}
                    className="h-11 rounded-xl bg-background"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    className="h-11 rounded-xl bg-background"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">
                    Proposed Topic or Message
                  </Label>
                  <Textarea
                    id="subject"
                    name="subject"
                    placeholder="Share the topics you'd like to teach, links to your work, or how we can help..."
                    value={form.subject}
                    onChange={handleChange}
                    rows={6}
                    className="rounded-xl bg-background resize-y min-h-36"
                    required
                  />
                </div>

                <Button type="submit" size="lg" className="w-full rounded-xl">
                  <Send className="size-4" />
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default JoinUs;
