import { baseApi } from "./baseApi";

export const reviewApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addReview: builder.mutation({
      query: (data) => ({
        url: "/reviews",
        method: "POST",
        body: data,
      }),
      invalidatesTags: (result, error, arg) => [
        "Reviews",
        { type: "Reviews", id: arg?.courseId },
        { type: "Courses", id: arg?.courseId },
        { type: "Courses", id: "LIST" },
      ],
    }),

    getCourseReviews: builder.query({
      query: (courseId) => `/reviews/${courseId}`,
      providesTags: (result, error, courseId) => [
        "Reviews",
        { type: "Reviews", id: courseId },
      ],
    }),

    updateReview: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/reviews/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Reviews", { type: "Courses", id: "LIST" }],
    }),

    deleteReview: builder.mutation({
      query: (id) => ({
        url: `/reviews/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Reviews", { type: "Courses", id: "LIST" }],
    }),
  }),
});

export const {
  useAddReviewMutation,
  useGetCourseReviewsQuery,
  useUpdateReviewMutation,
  useDeleteReviewMutation,
} = reviewApi;
