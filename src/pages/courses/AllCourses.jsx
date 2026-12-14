import { useGetAllCoursesQuery } from "@/services/coursesApi";
import CourseCatalogView from "@/components/common/CourseCatalogView";

function AllCourses() {
  const {
    data: allCourses = [],
    isLoading,
    error,
    refetch,
  } = useGetAllCoursesQuery();

  return (
    <CourseCatalogView
      title="Explore All Courses"
      description="Discover hands-on video courses taught by experienced engineers, designers, and domain specialists."
      breadcrumbs={[{ label: "All Courses" }]}
      courses={Array.isArray(allCourses) ? allCourses : []}
      isLoading={isLoading}
      error={error}
      onRetry={refetch}
    />
  );
}

export default AllCourses;
