import { useParams } from "react-router-dom";
import { useGetCoursesByCategoryQuery } from "@/services/coursesApi";
import CourseCatalogView from "@/components/common/CourseCatalogView";
import { CATEGORIES } from "@/utils/constants";

function Courses() {
  const { categoryId } = useParams();
  const decodedCategory = decodeURIComponent(categoryId || "");

  const {
    data: categoryCourses,
    isLoading,
    error,
    refetch,
  } = useGetCoursesByCategoryQuery(decodedCategory, {
    skip: !decodedCategory,
  });

  const matchedMeta = CATEGORIES.find(
    (c) => c.slug.toLowerCase() === decodedCategory.toLowerCase()
  );

  const coursesList = Array.isArray(categoryCourses)
    ? categoryCourses
    : Array.isArray(categoryCourses?.Courses)
    ? categoryCourses.Courses
    : [];

  const title =
    categoryCourses?.name || matchedMeta?.title || decodedCategory || "Courses";
  const description =
    categoryCourses?.description ||
    matchedMeta?.description ||
    `Explore curated ${title} courses designed to build practical, career-ready skills.`;

  return (
    <CourseCatalogView
      title={title}
      description={description}
      breadcrumbs={[
        { label: "Categories", to: "/categories" },
        { label: title },
      ]}
      courses={coursesList}
      isLoading={isLoading}
      error={error}
      onRetry={refetch}
    />
  );
}

export default Courses;
