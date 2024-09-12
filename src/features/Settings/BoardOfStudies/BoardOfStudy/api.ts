import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
import { BOARD_OF_STUDY_ENDPOINTS, SYSTEM_CONSTANTS } from "@/utils/constants/urlConstant";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import {
  IBoardOfStudy,
  IBoardOfStudyRequest,
  IBoardOfStudyResponse,
  IDropdownDataResponse,
  IFetchBoardOfStudyRequest,
  IShowBoardOfStudyResponse,
  ISubFacultyListRequest,
  ISubFacultyListResponse,
} from "@/features/Settings/BoardOfStudies/BoardOfStudies";

const { BOARD_OF_STUDY_LIST, BOARD_OF_STUDY, BOARD_OF_STUDY_DROPDOWN } = API_TAG_TYPES;
const { FETCH_BOARD_OF_STUDY_URL, FETCH_FACULTY_OF_STUDY_URL } = BOARD_OF_STUDY_ENDPOINTS;

const boardOfStudyApi = createApi({
  reducerPath: "boardOfStudyApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [BOARD_OF_STUDY_LIST, BOARD_OF_STUDY, BOARD_OF_STUDY_DROPDOWN],
  endpoints: (builder) => ({
    addBoardOfStudy: builder.mutation<IShowBoardOfStudyResponse, IBoardOfStudy>({
      query: (data) => ({
        url: FETCH_BOARD_OF_STUDY_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [BOARD_OF_STUDY_LIST],
    }),
    updateBoardOfStudy: builder.mutation<IShowBoardOfStudyResponse, IBoardOfStudyRequest>({
      query: ({ id, data }) => ({
        url: `${FETCH_BOARD_OF_STUDY_URL}/${id}`,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [BOARD_OF_STUDY_LIST, BOARD_OF_STUDY],
    }),
    listBoardOfStudy: builder.query<IBoardOfStudyResponse, void>({
      query: () => ({
        url: `${FETCH_BOARD_OF_STUDY_URL}`,
        method: GET,
      }),
      providesTags: [BOARD_OF_STUDY_LIST],
    }),
    showBoardOfStudy: builder.query<IShowBoardOfStudyResponse, IFetchBoardOfStudyRequest>({
      query: ({ uid }) => ({
        url: `${FETCH_BOARD_OF_STUDY_URL}/${uid}`,
        method: GET,
      }),
      providesTags: [BOARD_OF_STUDY_LIST],
    }),
    deleteBoardOfStudy: builder.mutation<IShowBoardOfStudyResponse, string>({
      query: (id) => ({
        url: `${FETCH_BOARD_OF_STUDY_URL}/${id}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [BOARD_OF_STUDY_LIST],
    }),
    fetchFacultyOfStudy: builder.query<IDropdownDataResponse, void>({
      query: () => ({
        url: FETCH_FACULTY_OF_STUDY_URL,
        method: GET,
      }),
      providesTags: [BOARD_OF_STUDY_DROPDOWN],
    }),
    fetchSubFacultyList: builder.query<ISubFacultyListResponse, ISubFacultyListRequest>({
      query: (data) => ({
        url: SYSTEM_CONSTANTS,
        method: GET,
        data,
      }),
    }),
  }),
});

export const {
  useAddBoardOfStudyMutation,
  useUpdateBoardOfStudyMutation,
  useListBoardOfStudyQuery,
  useShowBoardOfStudyQuery,
  useDeleteBoardOfStudyMutation,
  useFetchFacultyOfStudyQuery,
  useFetchSubFacultyListQuery,
} = boardOfStudyApi;

export default boardOfStudyApi;
