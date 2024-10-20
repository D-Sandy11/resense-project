// import { createApi } from "@reduxjs/toolkit/query/react";
// import axiosBaseQuery from "@/axiosconfig/baseQuery";

// import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
// import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
// import { EMPLOYEE_MASTERS } from "@/utils/constants/urlConstant";

// const { MARITAL_STATUS } = API_TAG_TYPES;
// const { EMP_MARITAL_STATUS } = EMPLOYEE_MASTERS;

// const maritalStatusApi = createApi({
//   reducerPath: "maritalStatusApi",
//   baseQuery: axiosBaseQuery(),
//   tagTypes: [MARITAL_STATUS],

//   endpoints: (builder) => ({
//     createMaritalStatuses: builder.mutation<>({
//       query: (data) => ({
//         url: EMP_MARITAL_STATUS,
//         method: POST,
//         data,
//         showSuccesNotification: true,
//       }),
//       invalidatesTags: [MARITAL_STATUS],
//     }),

//     fetchMaritalStatuses: builder.query<>({
//       query: () => ({
//         url: EMP_MARITAL_STATUS,
//         method: GET,
//         showSuccesNotification: true,
//       }),
//       providesTags: [MARITAL_STATUS],
//     }),

//     fetchSingleMaritalStatus: builder.query<>({
//       query: ({ uid }) => ({
//         url: `${EMP_MARITAL_STATUS}/${uid}`,
//         method: GET,
//       }),
//     }),

//     deleteMaritalStatus: builder.mutation<, string>({
//         query: (uid) => ({
//             url: `${EMP_MARITAL_STATUS}/${uid}`,
//             method: DELETE,
//             showSuccesNotification: true,
//           }),
//           invalidatesTags: [MARITAL_STATUS],
//     }),

//     updateMaritalStatus: builder.mutation<>({
//         query: (data) => ({
//           url: `${EMP_MARITAL_STATUS}/${data?.uid}`,
//           method: PUT,
//         //   data: data?.params,
//           showSuccesNotification: true,
//         }),
//         invalidatesTags: [MARITAL_STATUS],
//       }),
//     })
// });

// export const {
//     useCreateMaritalStatusesMutation,
//     useFetchMaritalStatusesQuery,
//     useFetchSingleMaritalStatusQuery,
//     useDeleteMaritalStatusMutation,
//     useUpdateMaritalStatusMutation,
// } = maritalStatusApi;

// export default maritalStatusApi;
