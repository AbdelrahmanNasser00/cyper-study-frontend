import { useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      toast.error("Please enter a valid email address");
      return;
    }
    setSubscribed(true);
    setEmail("");
    toast.success("You're subscribed to Cyber Study updates!");
  };

  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="container">
        <div className="max-w-3xl mx-auto rounded-3xl border border-border/80 bg-card p-8 sm:p-12 text-center shadow-sm">
          <div className="size-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
            {subscribed ? (
              <CheckCircle2 className="size-6 text-emerald-500" />
            ) : (
              <Mail className="size-6" />
            )}
          </div>

          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-foreground mb-3">
            Stay Ahead of the Learning Curve
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground mb-7 max-w-lg mx-auto">
            Get weekly course releases, career roadmaps, and exclusive student
            discount codes straight to your inbox.
          </p>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address"
              className="h-11 rounded-xl bg-background flex-1"
            />
            <Button type="submit" size="lg" className="h-11 rounded-xl px-6">
              Subscribe
            </Button>
          </form>

          <p className="text-xs text-muted-foreground mt-4">
            Zero spam. Unsubscribe anytime with a single click.
          </p>
        </div>
      </div>
    </section>
  );
}

export default NewsletterSection;
