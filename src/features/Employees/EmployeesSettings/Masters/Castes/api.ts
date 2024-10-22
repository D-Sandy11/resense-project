// import { createApi } from "@reduxjs/toolkit/query/react";
// import axiosBaseQuery from "@/axiosconfig/baseQuery";

// import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
// import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
// import { EMPLOYEE_MASTERS } from "@/utils/constants/urlConstant";

// const { CASTES } = API_TAG_TYPES;
// const { EMP_CASTES } = EMPLOYEE_MASTERS;

// const castesApi = createApi({
//   reducerPath: "castesApi",
//   baseQuery: axiosBaseQuery(),
//   tagTypes: [CASTES],

//   endpoints: (builder) => ({
//     createCastes: builder.mutation<>({
//       query: (data) => ({
//         url: EMP_CASTES,
//         method: POST,
//         data,
//         showSuccesNotification: true,
//       }),
//       invalidatesTags: [CASTES],
//     }),

//     fetchCastes: builder.query<>({
//       query: () => ({
//         url: EMP_CASTES,
//         method: GET,
//         showSuccesNotification: true,
//       }),
//       providesTags: [CASTES],
//     }),

//     fetchSingleCaste: builder.query<>({
//       query: ({ uid }) => ({
//         url: `${EMP_CASTES}/${uid}`,
//         method: GET,
//       }),
//     }),

//     deleteCaste: builder.mutation<, string>({
//         query: (uid) => ({
//             url: `${EMP_CASTES}/${uid}`,
//             method: DELETE,
//             showSuccesNotification: true,
//           }),
//           invalidatesTags: [CASTES],
//     }),

//     updateCaste: builder.mutation<>({
//         query: (data) => ({
//           url: `${EMP_CASTES}/${data?.uid}`,
//           method: PUT,
//         //   data: data?.params,
//           showSuccesNotification: true,
//         }),
//         invalidatesTags: [CASTES],
//       }),
//     })
// });

// export const {
//     useCreateCastesMutation,
//     useFetchCastesQuery,
//     useFetchSingleCasteQuery,
//     useDeleteCasteMutation,
//     useUpdateCasteMutation,
// } = castesApi;

// export default castesApi;
