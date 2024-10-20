// import { createApi } from "@reduxjs/toolkit/query/react";
// import axiosBaseQuery from "@/axiosconfig/baseQuery";

// import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
// import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
// import { EMPLOYEE_MASTERS } from "@/utils/constants/urlConstant";

// const { RELIGIONS } = API_TAG_TYPES;
// const { EMP_RELIGIONS } = EMPLOYEE_MASTERS;

// const religionsApi = createApi({
//   reducerPath: "religionsApi",
//   baseQuery: axiosBaseQuery(),
//   tagTypes: [RELIGIONS],

//   endpoints: (builder) => ({
//     createReligions: builder.mutation<>({
//       query: (data) => ({
//         url: EMP_RELIGIONS,
//         method: POST,
//         data,
//         showSuccesNotification: true,
//       }),
//       invalidatesTags: [RELIGIONS],
//     }),

//     fetchReligions: builder.query<>({
//       query: () => ({
//         url: EMP_RELIGIONS,
//         method: GET,
//         showSuccesNotification: true,
//       }),
//       providesTags: [RELIGIONS],
//     }),

//     fetchSingleReligion: builder.query<>({
//       query: ({ uid }) => ({
//         url: `${EMP_RELIGIONS}/${uid}`,
//         method: GET,
//       }),
//     }),

//     deleteReligion: builder.mutation<, string>({
//         query: (uid) => ({
//             url: `${EMP_RELIGIONS}/${uid}`,
//             method: DELETE,
//             showSuccesNotification: true,
//           }),
//           invalidatesTags: [RELIGIONS],
//     }),

//     updateReligion: builder.mutation<>({
//         query: (data) => ({
//           url: `${EMP_RELIGIONS}/${data?.uid}`,
//           method: PUT,
//         //   data: data?.params,
//           showSuccesNotification: true,
//         }),
//         invalidatesTags: [RELIGIONS],
//       }),
//     })
// });

// export const {
//     useCreateReligionsMutation,
//     useFetchReligionsQuery,
//     useFetchSingleReligionQuery,
//     useDeleteReligionMutation,
//     useUpdateReligionMutation,
// } = religionsApi;

// export default religionsApi;
