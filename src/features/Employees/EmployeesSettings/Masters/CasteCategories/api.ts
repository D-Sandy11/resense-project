// import { createApi } from "@reduxjs/toolkit/query/react";
// import axiosBaseQuery from "@/axiosconfig/baseQuery";

// import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
// import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
// import { EMPLOYEE_MASTERS } from "@/utils/constants/urlConstant";

// const { CASTE_CATEGORIES } = API_TAG_TYPES;
// const { EMP_CASTE_CATEGORIES } = EMPLOYEE_MASTERS;

// const casteCategoriesApi = createApi({
//   reducerPath: "casteCategoriesApi",
//   baseQuery: axiosBaseQuery(),
//   tagTypes: [CASTE_CATEGORIES],

//   endpoints: (builder) => ({
//     createCasteCategories: builder.mutation<>({
//       query: (data) => ({
//         url: EMP_CASTE_CATEGORIES,
//         method: POST,
//         data,
//         showSuccesNotification: true,
//       }),
//       invalidatesTags: [CASTE_CATEGORIES],
//     }),

//     fetchCasteCategories: builder.query<>({
//       query: () => ({
//         url: EMP_CASTE_CATEGORIES,
//         method: GET,
//         showSuccesNotification: true,
//       }),
//       providesTags: [CASTE_CATEGORIES],
//     }),

//     fetchSingleCasteCategory: builder.query<>({
//       query: ({ uid }) => ({
//         url: `${EMP_CASTE_CATEGORIES}/${uid}`,
//         method: GET,
//       }),
//     }),

//     deleteCasteCategory: builder.mutation<, string>({
//         query: (uid) => ({
//             url: `${EMP_CASTE_CATEGORIES}/${uid}`,
//             method: DELETE,
//             showSuccesNotification: true,
//           }),
//           invalidatesTags: [CASTE_CATEGORIES],
//     }),

//     updateCasteCategory: builder.mutation<>({
//         query: (data) => ({
//           url: `${EMP_CASTE_CATEGORIES}/${data?.uid}`,
//           method: PUT,
//         //   data: data?.params,
//           showSuccesNotification: true,
//         }),
//         invalidatesTags: [CASTE_CATEGORIES],
//       }),
//     })
// });

// export const {
//     useCreateCasteCategoriesMutation,
//     useFetchCasteCategoriesQuery,
//     useFetchSingleCasteCategoryQuery,
//     useDeleteCasteCategoryMutation,
//     useUpdateCasteCategoryMutation,
// } = casteCategoriesApi;

// export default casteCategoriesApi;
