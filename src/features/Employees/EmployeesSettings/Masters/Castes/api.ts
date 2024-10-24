import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import { EMPLOYEE_MASTERS } from "@/utils/constants/urlConstant";
import { ICasteListResponse, ICasteResponseData, ICasteSingleFetchData, ICastesPayload } from "./Castes";

const { CASTES } = API_TAG_TYPES;
const { EMP_CASTES } = EMPLOYEE_MASTERS;

const castesApi = createApi({
  reducerPath: "castesApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [CASTES],

  endpoints: (builder) => ({
    createCastes: builder.mutation<ICasteResponseData, ICastesPayload>({
      query: (data) => ({
        url: EMP_CASTES,
        method: POST,
        data: { caste: data },
        showSuccesNotification: true,
      }),
      invalidatesTags: [CASTES],
    }),

    fetchCastes: builder.query<ICasteListResponse, void>({
      query: () => ({
        url: EMP_CASTES,
        method: GET,
      }),
      providesTags: [CASTES],
    }),

    fetchSingleCaste: builder.query<ICasteSingleFetchData, { uid: string }>({
      query: ({ uid }) => ({
        url: `${EMP_CASTES}/${uid}`,
        method: GET,
      }),
    }),

    deleteCaste: builder.mutation<ICasteSingleFetchData, string>({
      query: (uid) => ({
        url: `${EMP_CASTES}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [CASTES],
    }),

    updateCaste: builder.mutation<ICasteSingleFetchData, { uid: string; caste: ICastesPayload }>({
      query: (data) => ({
        url: `${EMP_CASTES}/${data?.uid}`,
        method: PUT,
        data: { caste: data.caste },
        showSuccesNotification: true,
      }),
      invalidatesTags: [CASTES],
    }),
  }),
});

export const {
  useCreateCastesMutation,
  useFetchCastesQuery,
  useFetchSingleCasteQuery,
  useDeleteCasteMutation,
  useUpdateCasteMutation,
} = castesApi;

export default castesApi;
