import { logout } from "@/store/Slices/authSlice";
import { TOKEN_KEY } from "@/utils/constants";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_BASE_URL || "http://localhost:8080/api",
  prepareHeaders: (headers) => {
    const token =
      localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

const baseQueryWithReauth = async (args, api, extraOptions) => {
  const result = await baseQuery(args, api, extraOptions);
  if (
    result.error &&
    (result.error?.status === 401 || result.error?.originalStatus === 401)
  ) {
    const hadToken =
      localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);
    if (hadToken) {
      api.dispatch(logout());
    }
  }
  return result;
};

export const baseApi = createApi({
  baseQuery: baseQueryWithReauth,
  endpoints: () => ({}),
  tagTypes: [
    "Auth",
    "Cart",
    "Wishlist",
    "Courses",
    "Lesson",
    "Profile",
    "Reviews",
    "Progress",
    "Certificate",
    "InstructorDashboard",
    "Enrollments",
  ],
  keepUnusedDataFor: 60,
});
