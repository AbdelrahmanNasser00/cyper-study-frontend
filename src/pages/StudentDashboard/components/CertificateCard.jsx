import { Link } from "react-router-dom";
import { Award, Calendar, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { COURSE_FALLBACK_IMAGE } from "@/utils/constants";
import { handleCourseImageError } from "@/utils/courseHelpers";

function CertificateCard({ certificate }) {
  const courseTitle =
    certificate?.Course?.title || "Certificate of Completion";
  const dateLabel = certificate?.createdAt
    ? new Date(certificate.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : null;

  return (
    <div className="group flex flex-col rounded-2xl border border-border/80 bg-background/50 overflow-hidden shadow-2xs hover:shadow-md hover:border-amber-400/60 transition-all">
      <div className="relative h-40 bg-muted overflow-hidden border-b">
        <img
          src={certificate?.Course?.thumbnail || COURSE_FALLBACK_IMAGE}
          onError={handleCourseImageError}
          alt={courseTitle}
          className="size-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent flex items-end p-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 text-slate-950 text-xs font-bold px-3 py-1 shadow-xs">
            <Award className="size-3.5" />
            Verified Credential
          </span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h4 className="font-display font-bold text-base line-clamp-2">
            {courseTitle}
          </h4>
          {dateLabel && (
            <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground mt-1.5">
              <Calendar className="size-3.5" />
              Issued {dateLabel}
            </p>
          )}
        </div>

        <Button asChild variant="outline" size="sm" className="w-full rounded-xl">
          <Link to={`/student/certificate/${certificate.id}`}>
            View &amp; Print Certificate
            <ExternalLink className="size-3.5" />
          </Link>
        </Button>
      </div>
    </div>
  );
}

export default CertificateCard;
