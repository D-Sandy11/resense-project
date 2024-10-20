// import { createApi } from "@reduxjs/toolkit/query/react";
// import axiosBaseQuery from "@/axiosconfig/baseQuery";

// import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
// import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
// import { EMPLOYEE_MASTERS } from "@/utils/constants/urlConstant";

// const { MOTHER_TONGUES } = API_TAG_TYPES;
// const { EMP_MOTHER_TONGUES } = EMPLOYEE_MASTERS;

// const motherTonguesApi = createApi({
//   reducerPath: "motherTonguesApi",
//   baseQuery: axiosBaseQuery(),
//   tagTypes: [MOTHER_TONGUES],

//   endpoints: (builder) => ({
//     createMotherTongues: builder.mutation<>({
//       query: (data) => ({
//         url: EMP_MOTHER_TONGUES,
//         method: POST,
//         data,
//         showSuccesNotification: true,
//       }),
//       invalidatesTags: [MOTHER_TONGUES],
//     }),

//     fetchMotherTongues: builder.query<>({
//       query: () => ({
//         url: EMP_MOTHER_TONGUES,
//         method: GET,
//         showSuccesNotification: true,
//       }),
//       providesTags: [MOTHER_TONGUES],
//     }),

//     fetchSingleMotherTongue: builder.query<>({
//       query: ({ uid }) => ({
//         url: `${EMP_MOTHER_TONGUES}/${uid}`,
//         method: GET,
//       }),
//     }),

//     deleteMotherTongue: builder.mutation<, string>({
//         query: (uid) => ({
//             url: `${EMP_MOTHER_TONGUES}/${uid}`,
//             method: DELETE,
//             showSuccesNotification: true,
//           }),
//           invalidatesTags: [MOTHER_TONGUES],
//     }),

//     updateMotherTongue: builder.mutation<>({
//         query: (data) => ({
//           url: `${EMP_MOTHER_TONGUES}/${data?.uid}`,
//           method: PUT,
//         //   data: data?.params,
//           showSuccesNotification: true,
//         }),
//         invalidatesTags: [MOTHER_TONGUES],
//       }),
//     })
// });

// export const {
//     useCreateMotherTonguesMutation,
//     useFetchMotherTonguesQuery,
//     useFetchSingleMotherTongueQuery,
//     useDeleteMotherTongueMutation,
//     useUpdateMotherTongueMutation,
// } = motherTonguesApi;

// export default motherTonguesApi;
