import { Quote, Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getUserInitials } from "@/utils/courseHelpers";

const TestimonialCard = ({
  name,
  avatar,
  role,
  company,
  testimonial,
  rating = 5,
}) => {
  return (
    <div className="relative flex flex-col justify-between rounded-2xl border border-border/80 bg-card p-6 sm:p-7 shadow-xs hover:shadow-md transition-all duration-300">
      <Quote className="absolute top-6 right-6 size-8 text-primary/10" />

      <div>
        <div className="flex items-center gap-1 mb-4">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={16}
              className={
                star <= rating
                  ? "fill-amber-400 text-amber-400"
                  : "text-muted-foreground/30"
              }
            />
          ))}
        </div>

        <p className="text-sm sm:text-base text-foreground/90 leading-relaxed mb-6">
          &ldquo;{testimonial}&rdquo;
        </p>
      </div>

      <div className="flex items-center gap-3.5 pt-4 border-t border-border/60">
        <Avatar className="size-11 border">
          <AvatarImage src={avatar} alt={name} className="object-cover" />
          <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
            {getUserInitials(name)}
          </AvatarFallback>
        </Avatar>
        <div>
          <h4 className="font-semibold text-sm text-foreground">{name}</h4>
          <p className="text-xs text-muted-foreground">
            {role}
            {company ? ` · ${company}` : ""}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
