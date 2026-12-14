import { BookOpen, GraduationCap } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CoursesListTab from "./CoursesListTab";
import CertificateTab from "./CertificateTab";

function TabsInDashboard() {
  return (
    <Tabs defaultValue="my-courses" className="w-full">
      <TabsList className="h-auto p-1.5 rounded-2xl bg-muted/80 mb-6 flex flex-wrap gap-1.5 w-full sm:w-fit">
        <TabsTrigger
          value="my-courses"
          className="flex-1 sm:flex-initial px-4 py-2 rounded-xl text-sm font-medium cursor-pointer"
        >
          <BookOpen className="size-4 mr-1.5" />
          All Enrolled Courses
        </TabsTrigger>
        <TabsTrigger
          value="certificates"
          className="flex-1 sm:flex-initial px-4 py-2 rounded-xl text-sm font-medium cursor-pointer"
        >
          <GraduationCap className="size-4 mr-1.5" />
          My Certificates
        </TabsTrigger>
      </TabsList>

      <TabsContent value="my-courses">
        <CoursesListTab />
      </TabsContent>
      <TabsContent value="certificates">
        <CertificateTab />
      </TabsContent>
    </Tabs>
  );
}

export default TabsInDashboard;
