import { baseApi } from "./baseApi";

export const coursesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Public routes
    getAllCourses: builder.query({
      query: () => ({ url: "courses", method: "GET" }),
      providesTags: (result) =>
        Array.isArray(result)
          ? [
              ...result.map(({ id }) => ({ type: "Courses", id })),
              { type: "Courses", id: "LIST" },
            ]
          : [{ type: "Courses", id: "LIST" }],
    }),
    getCourseById: builder.query({
      query: (id) => ({ url: `courses/${id}`, method: "GET" }),
      providesTags: (result, error, id) => [{ type: "Courses", id }],
    }),
    searchCourses: builder.query({
      query: (query) => ({
        url: `courses/search?query=${encodeURIComponent(query)}`,
        method: "GET",
      }),
    }),
    getCoursesByCategory: builder.query({
      query: (category) => ({
        url: `categories/${encodeURIComponent(category)}`,
        method: "GET",
      }),
      providesTags: [{ type: "Courses", id: "LIST" }],
    }),
    topCourses: builder.query({
      query: (limit = 4) => ({
        url: `courses/top?limit=${limit}`,
        method: "GET",
      }),
      providesTags: [{ type: "Courses", id: "LIST" }],
    }),

    // Instructor routes
    createCourse: builder.mutation({
      query: (courseData) => ({
        url: "courses",
        method: "POST",
        body: courseData,
      }),
      invalidatesTags: [{ type: "Courses", id: "LIST" }, "InstructorDashboard"],
    }),
    getInstructorCourses: builder.query({
      query: () => ({ url: "courses/my-courses", method: "GET" }),
      providesTags: (result) =>
        Array.isArray(result)
          ? [
              ...result.map(({ id }) => ({ type: "Courses", id })),
              { type: "Courses", id: "LIST" },
            ]
          : [{ type: "Courses", id: "LIST" }],
    }),
    getInstructorCourseById: builder.query({
      query: (id) => ({ url: `courses/my-courses/${id}`, method: "GET" }),
      providesTags: (result, error, id) => [{ type: "Courses", id }],
    }),
    updateCourse: builder.mutation({
      query: ({ id, ...body }) => ({
        url: `courses/my-courses/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "Courses", id },
        { type: "Courses", id: Number(id) },
        { type: "Courses", id: "LIST" },
        "InstructorDashboard",
      ],
    }),
    deleteCourse: builder.mutation({
      query: (id) => ({
        url: `courses/my-courses/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [
        { type: "Courses", id },
        { type: "Courses", id: "LIST" },
        "InstructorDashboard",
      ],
    }),

    // Student routes
    getStudentEnrolledCourses: builder.query({
      query: () => ({ url: "courses/my-enrollments", method: "GET" }),
      providesTags: ["Enrollments"],
    }),
    getStudentEnrolledCourseById: builder.query({
      query: (courseId) => `courses/my-enrollments/${courseId}`,
      transformResponse: (response) => ({
        isEnrolled: Boolean(
          response?.Enrollments && response.Enrollments.length > 0
        ),
        course: response || null,
      }),
      providesTags: (result, error, courseId) => [
        "Enrollments",
        { type: "Enrollments", id: courseId },
      ],
    }),

    // Progress routes
    makeLessonAsCompleted: builder.mutation({
      query: (course) => ({
        url: "progress/mark-completed",
        method: "POST",
        body: course,
      }),
      invalidatesTags: ["Progress", "Enrollments", "Lesson"],
    }),
    getProgress: builder.query({
      query: (courseId) => ({
        url: `progress/course-progress/${courseId}`,
        method: "GET",
      }),
      providesTags: (result, error, courseId) => [
        "Progress",
        { type: "Progress", id: courseId },
      ],
    }),
  }),
});

export const {
  useGetAllCoursesQuery,
  useGetCourseByIdQuery,
  useSearchCoursesQuery,
  useGetCoursesByCategoryQuery,
  useTopCoursesQuery,
  useCreateCourseMutation,
  useGetInstructorCoursesQuery,
  useGetInstructorCourseByIdQuery,
  useUpdateCourseMutation,
  useDeleteCourseMutation,
  useGetStudentEnrolledCoursesQuery,
  useGetStudentEnrolledCourseByIdQuery,
  useMakeLessonAsCompletedMutation,
  useGetProgressQuery,
} = coursesApi;
