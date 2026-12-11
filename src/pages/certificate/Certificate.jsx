import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Award, Printer, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import LoadingSpinner from "@/components/common/loadingSpinner";
import BrandLogo from "@/components/common/BrandLogo";
import { useGetCertificateByIdQuery } from "@/services/certificateApi";
import { getInstructorName } from "@/utils/courseHelpers";

const Certificate = () => {
  const { id } = useParams();
  const {
    data: certificate,
    isLoading,
    isError,
  } = useGetCertificateByIdQuery(id, { skip: !id });

  if (isLoading) {
    return <LoadingSpinner fullScreen label="Loading certificate..." />;
  }

  if (isError || !certificate) {
    return (
      <div className="min-h-[65dvh] flex items-center justify-center p-4">
        <div className="max-w-md w-full rounded-3xl border bg-card p-10 text-center">
          <h2 className="font-display font-bold text-2xl mb-2">
            Certificate Not Found
          </h2>
          <p className="text-sm text-muted-foreground mb-6">
            We couldn&apos;t locate this certificate record. Return to your
            dashboard to view all earned credentials.
          </p>
          <Button asChild>
            <Link to="/student/dashboard">Back to Dashboard</Link>
          </Button>
        </div>
      </div>
    );
  }

  const recipientName =
    [certificate.User?.firstname, certificate.User?.lastname]
      .filter(Boolean)
      .join(" ")
      .trim() || "Verified Cyber Study Learner";

  const courseTitle =
    certificate.Course?.title || "Cyber Study Professional Program";

  const instructorName = getInstructorName(
    certificate.Course?.instructor,
    "Cyber Study Faculty"
  );

  const rawDate = certificate.createdAt || certificate.issuedAt;
  const formattedDate = rawDate
    ? new Date(rawDate).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });

  return (
    <div className="py-10 md:py-14 px-4">
      <div className="container max-w-4xl space-y-6">
        {/* Action Bar (hidden when printing) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3">
          <Button asChild variant="outline" size="sm">
            <Link to="/student/dashboard">
              <ArrowLeft className="size-4" />
              Back to Student Dashboard
            </Link>
          </Button>

          <Button onClick={() => window.print()} size="sm">
            <Printer className="size-4" />
            Print / Save PDF
          </Button>
        </div>

        {/* Prestige Certificate Frame */}
        <div className="relative rounded-3xl bg-white text-slate-900 shadow-2xl border-4 border-amber-400/80 overflow-hidden p-2 sm:p-3">
          <div className="rounded-2xl border border-slate-200 p-6 sm:p-12 md:p-14 relative">
            {/* Top Emblem */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-8 border-b border-slate-200">
              <BrandLogo to={null} />
              <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 px-3.5 py-1 text-xs font-semibold">
                <Award className="size-4 text-amber-500" />
                Official Credential
              </div>
            </div>

            {/* Body */}
            <div className="py-10 sm:py-12 text-center space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-indigo-600">
                Certificate of Completion
              </p>
              <p className="text-sm text-slate-500">This certifies that</p>

              <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-slate-900 py-2">
                {recipientName}
              </h1>

              <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
                has successfully completed all curriculum modules and
                assessments for
              </p>

              <h2 className="font-display font-bold text-xl sm:text-2xl md:text-3xl text-indigo-700 pt-1">
                {courseTitle}
              </h2>
            </div>

            {/* Signatures & Metadata */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-slate-200 text-center sm:text-left">
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400 mb-1">
                  Lead Instructor
                </p>
                <p className="font-display font-bold text-base text-slate-900">
                  {instructorName}
                </p>
              </div>

              <div className="sm:text-center">
                <p className="text-xs uppercase tracking-wider text-slate-400 mb-1">
                  Date Issued
                </p>
                <p className="font-semibold text-base text-slate-900">
                  {formattedDate}
                </p>
              </div>

              <div className="sm:text-right">
                <p className="text-xs uppercase tracking-wider text-slate-400 mb-1">
                  Credential ID
                </p>
                <p className="font-mono text-xs sm:text-sm font-semibold text-slate-800 break-all">
                  {certificate.certificateCode || `CS-${certificate.id}`}
                </p>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-dashed border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-emerald-600" />
                Verified by Cyber Study Learning Platform
              </span>
              <span>&copy; {new Date().getFullYear()} Cyber Study</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Certificate;
