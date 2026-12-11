import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ContentTab from "./ContentTab";
import DescriptionTab from "./DescriptionTab";
import InstructorTab from "./InstructorTab";
import ReviewTab from "./ReviewTab";

function TabsInCourseDetails({
  course,
  lessons = [],
  isEnrolled = false,
  whatYouWillLearn = [],
  requirements = [],
}) {
  return (
    <section className="container mt-10 md:mt-14">
      <Tabs defaultValue="content" className="w-full">
        <TabsList className="w-full sm:w-auto h-auto flex flex-wrap justify-start gap-1.5 rounded-2xl bg-muted/80 p-1.5 mb-8">
          <TabsTrigger
            value="content"
            className="flex-1 sm:flex-initial px-4 py-2 rounded-xl text-sm font-medium cursor-pointer"
          >
            Curriculum ({lessons.length})
          </TabsTrigger>
          <TabsTrigger
            value="description"
            className="flex-1 sm:flex-initial px-4 py-2 rounded-xl text-sm font-medium cursor-pointer"
          >
            Overview
          </TabsTrigger>
          <TabsTrigger
            value="instructor"
            className="flex-1 sm:flex-initial px-4 py-2 rounded-xl text-sm font-medium cursor-pointer"
          >
            Instructor
          </TabsTrigger>
          <TabsTrigger
            value="reviews"
            className="flex-1 sm:flex-initial px-4 py-2 rounded-xl text-sm font-medium cursor-pointer"
          >
            Reviews
          </TabsTrigger>
        </TabsList>

        <TabsContent value="content">
          <ContentTab lessons={lessons} isEnrolled={isEnrolled} />
        </TabsContent>

        <TabsContent value="description">
          <DescriptionTab
            course={course}
            whatYouWillLearn={whatYouWillLearn}
            requirements={requirements}
          />
        </TabsContent>

        <TabsContent value="instructor">
          <InstructorTab course={course} />
        </TabsContent>

        <TabsContent value="reviews">
          <ReviewTab course={course} />
        </TabsContent>
      </Tabs>
    </section>
  );
}

export default TabsInCourseDetails;
