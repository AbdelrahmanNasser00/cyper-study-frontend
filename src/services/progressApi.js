import { baseApi } from "./baseApi";

export const progressApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    markLessonCompleted: builder.mutation({
      query: (data) => ({
        url: "/progress/mark-completed",
        method: "POST",
        body: data,
      }),
      invalidatesTags: (result, error, arg) => [
        "Progress",
        { type: "Progress", id: arg?.courseId },
        "Enrollments",
        "Lesson",
      ],
    }),

    getCourseProgress: builder.query({
      query: (courseId) => ({
        url: `/progress/course-progress/${courseId}`,
        method: "GET",
      }),
      providesTags: (result, error, courseId) => [
        "Progress",
        { type: "Progress", id: courseId },
      ],
    }),
  }),
  overrideExisting: false,
});

export const { useMarkLessonCompletedMutation, useGetCourseProgressQuery } =
  progressApi;
