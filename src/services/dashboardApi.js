import { baseApi } from "./baseApi";

export const dashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSummary: builder.query({
      query: () => "/instructor/dashboard/summary",
      providesTags: ["InstructorDashboard"],
    }),
    getRatingsSummary: builder.query({
      query: () => "/instructor/dashboard/ratings-summary",
      providesTags: ["InstructorDashboard"],
    }),
    getCoursePerformance: builder.query({
      query: (courseId) =>
        `/instructor/dashboard/course-performance/${courseId}`,
      providesTags: (result, error, courseId) => [
        "InstructorDashboard",
        { type: "InstructorDashboard", id: courseId },
      ],
    }),
    getMonthlyEarnings: builder.query({
      query: () => "/instructor/dashboard/earnings/monthly",
      providesTags: ["InstructorDashboard"],
    }),
  }),
});

export const {
  useGetSummaryQuery,
  useGetRatingsSummaryQuery,
  useGetCoursePerformanceQuery,
  useGetMonthlyEarningsQuery,
} = dashboardApi;
