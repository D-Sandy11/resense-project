// import { createApi } from "@reduxjs/toolkit/query/react";
// import axiosBaseQuery from "@/axiosconfig/baseQuery";

// import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
// import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
// import { EMPLOYEE_MASTERS } from "@/utils/constants/urlConstant";

// const { SALUTATIONS } = API_TAG_TYPES;
// const { EMP_SALUTATIONS } = EMPLOYEE_MASTERS;

// const salutationsApi = createApi({
//   reducerPath: "salutationsApi",
//   baseQuery: axiosBaseQuery(),
//   tagTypes: [SALUTATIONS],

//   endpoints: (builder) => ({
//     createSalutations: builder.mutation<>({
//       query: (data) => ({
//         url: EMP_SALUTATIONS,
//         method: POST,
//         data,
//         showSuccesNotification: true,
//       }),
//       invalidatesTags: [SALUTATIONS],
//     }),

//     fetchSalutations: builder.query<>({
//       query: () => ({
//         url: EMP_SALUTATIONS,
//         method: GET,
//         showSuccesNotification: true,
//       }),
//       providesTags: [SALUTATIONS],
//     }),

//     fetchSingleSalutation: builder.query<>({
//       query: ({ uid }) => ({
//         url: `${EMP_SALUTATIONS}/${uid}`,
//         method: GET,
//       }),
//     }),

//     deleteSalutation: builder.mutation<, string>({
//         query: (uid) => ({
//             url: `${EMP_SALUTATIONS}/${uid}`,
//             method: DELETE,
//             showSuccesNotification: true,
//           }),
//           invalidatesTags: [SALUTATIONS],
//     }),

//     updateSalutation: builder.mutation<>({
//         query: (data) => ({
//           url: `${EMP_SALUTATIONS}/${data?.uid}`,
//           method: PUT,
//         //   data: data?.params,
//           showSuccesNotification: true,
//         }),
//         invalidatesTags: [SALUTATIONS],
//       }),
//     })
// });

// export const {
//     useCreateSalutationsMutation,
//     useFetchSalutationsQuery,
//     useFetchSingleSalutationQuery,
//     useDeleteSalutationMutation,
//     useUpdateSalutationMutation,
// } = salutationsApi;

// export default salutationsApi;
