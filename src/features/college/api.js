import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const collegeApi = createApi({
  reducerPath: "collegeApi",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:5000/" }),
  tagTypes: ["colleges"],
  endpoints: (builder) => ({
    fetchColleges: builder.query({
      query: () => "/colleges",
      providesTags: ["colleges"],
    }),
    fetchCollege: builder.query({
      query: (id) => `/colleges/${id}`,
    }),
    addCollege: builder.mutation({
      query: (data) => ({
        url: "/colleges",
        method: "post",
        body: data,
      }),
      invalidatesTags: ["colleges"],
    }),
    updateCollege: builder.mutation({
      query: ({ id, ...rest }) => ({
        url: `/colleges/${id}`,
        method: "put",
        body: rest,
      }),
      invalidatesTags: ["colleges"],
    }),
    deleteCollege: builder.mutation({
      query: (id) => ({
        url: `/colleges/${id}`,
        method: "delete",
      }),
      invalidatesTags: ["colleges"],
    }),
  }),
});

export const {
  useFetchCollegesQuery,
  useFetchCollegeQuery,
  useAddCollegeMutation,
  useUpdateCollegeMutation,
  useDeleteCollegeMutation,
} = collegeApi;

export default collegeApi;
