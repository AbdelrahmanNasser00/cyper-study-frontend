import { baseApi } from "@/services/baseApi";

export const certificatesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    generateCertificate: builder.mutation({
      query: (data) => ({
        url: "/certificate",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Certificate", "InstructorDashboard"],
    }),

    getAllCertificates: builder.query({
      query: () => ({
        url: "/certificate",
        method: "GET",
      }),
      providesTags: ["Certificate"],
    }),

    getMyCertificates: builder.query({
      query: () => ({
        url: "/certificate/my-certificates",
        method: "GET",
      }),
      providesTags: ["Certificate"],
    }),

    getCertificateById: builder.query({
      query: (id) => ({
        url: `/certificate/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [
        "Certificate",
        { type: "Certificate", id },
      ],
    }),

    deleteCertificate: builder.mutation({
      query: (id) => ({
        url: `/certificate/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Certificate"],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGenerateCertificateMutation,
  useGetAllCertificatesQuery,
  useGetMyCertificatesQuery,
  useGetCertificateByIdQuery,
  useDeleteCertificateMutation,
} = certificatesApi;
