import { GraduationCap, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetMyCertificatesQuery } from "@/services/certificateApi";
import CertificateCard from "./CertificateCard";

function CertificateTab() {
  const {
    data: certificates = [],
    isLoading,
    isError,
    refetch,
  } = useGetMyCertificatesQuery();

  const certs = Array.isArray(certificates) ? certificates : [];

  return (
    <div className="rounded-3xl border bg-card p-6 sm:p-8 shadow-2xs space-y-6">
      <div>
        <h3 className="font-display font-bold text-xl">My Certificates</h3>
        <p className="text-sm text-muted-foreground mt-0.5">
          Official completion credentials ready to view, share, or print as PDF
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-56 rounded-2xl" />
          ))}
        </div>
      ) : isError ? (
        <div className="py-10 text-center">
          <p className="text-sm text-destructive mb-4">
            Unable to load certificates right now.
          </p>
          <Button onClick={() => refetch()} variant="outline" size="sm">
            <RefreshCw className="size-4" />
            Retry
          </Button>
        </div>
      ) : certs.length === 0 ? (
        <div className="py-12 text-center text-muted-foreground">
          <GraduationCap className="size-8 mx-auto mb-3 opacity-40" />
          <p className="text-sm font-medium">
            Complete 100% of any enrolled course to earn your verified
            Certificate of Completion.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certs.map((certificate) => (
            <CertificateCard key={certificate.id} certificate={certificate} />
          ))}
        </div>
      )}
    </div>
  );
}

export default CertificateTab;
