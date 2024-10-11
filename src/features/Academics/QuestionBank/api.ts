import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT } from "@/utils/constants/apiConstants";
import {
  DIFFICULTY_LEVEL_URL,
  QUESTION_BANK_DROPDOWN_URL,
  QUESTION_BANK_URL,
  SYSTEM_CONSTANTS,
} from "@/utils/constants/urlConstant";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";

import {
  ICreateDifficultyLevelApiResponse,
  IDifficultyLevelApiEditRequest,
  IDifficultyLevelApiRequestData,
  IDifficultyLevelApiResponse,
  IFetchQuestionBankRequest,
  IParamsData,
  IQuestionBankApiEditRequest,
  IQuestionBankApiRequestData,
  IQuestionBankApiResponse,
  IQuestionBankDropdownApiResponse,
  IQuestionBankShowApiResponse,
  IQuestionTypeListRequest,
  IQuestionTypeListResponse,
} from "@/features/Academics/QuestionBank/QuestionBank";

import { DELETE } from "@/features/Academics/QuestionBank/constant.ts";

const { QUESTION_BANK_LIST, QUESTION_BANK_DROPDOWN, DIFFICULTY_LEVEL, QUESTION_BANK_SHOW_LIST } = API_TAG_TYPES;

const questionBankApi = createApi({
  reducerPath: "questionBankApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [QUESTION_BANK_LIST, QUESTION_BANK_DROPDOWN, DIFFICULTY_LEVEL, QUESTION_BANK_SHOW_LIST],
  endpoints: (builder) => ({
    fetchQuestionBankList: builder.query<IQuestionBankApiResponse, IParamsData>({
      query: ({ searchValue, currentPage, pageSize, filterString }) => ({
        url: `${QUESTION_BANK_URL}?page=${currentPage}&per_page=${pageSize}&${filterString}&search=${searchValue}`,
        method: GET,
      }),
      providesTags: [QUESTION_BANK_LIST],
    }),
    fetchQuestionBankDropdownList: builder.query<IQuestionBankDropdownApiResponse, void>({
      query: (data) => ({
        url: QUESTION_BANK_DROPDOWN_URL,
        method: GET,
        data,
      }),
      providesTags: [QUESTION_BANK_DROPDOWN],
    }),
    showQuestionBank: builder.query<IQuestionBankShowApiResponse, IFetchQuestionBankRequest>({
      query: ({ uid }) => ({
        url: `${QUESTION_BANK_URL}/${uid}`,
        method: GET,
      }),
      providesTags: [QUESTION_BANK_SHOW_LIST],
    }),

    createQuestionBank: builder.mutation<void, IQuestionBankApiRequestData>({
      query: (data) => ({
        url: QUESTION_BANK_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [QUESTION_BANK_LIST, QUESTION_BANK_DROPDOWN, DIFFICULTY_LEVEL],
    }),
    updateQuestionBank: builder.mutation<IQuestionBankShowApiResponse, IQuestionBankApiEditRequest>({
      query: ({ id, data }) => ({
        url: `${QUESTION_BANK_URL}/${id}`,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [QUESTION_BANK_LIST, QUESTION_BANK_DROPDOWN, QUESTION_BANK_SHOW_LIST, DIFFICULTY_LEVEL],
    }),
    deleteQuestionBank: builder.mutation<IQuestionBankApiResponse, string | undefined>({
      query: (id) => ({
        url: `${QUESTION_BANK_URL}/${id}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [QUESTION_BANK_LIST, QUESTION_BANK_DROPDOWN],
    }),
    fetchDifficultyLevelList: builder.query<IDifficultyLevelApiResponse, void>({
      query: (data) => ({
        url: `${DIFFICULTY_LEVEL_URL}`,
        method: GET,
        data,
      }),
      providesTags: [DIFFICULTY_LEVEL],
    }),
    addDifficultyLevel: builder.mutation<ICreateDifficultyLevelApiResponse, IDifficultyLevelApiRequestData>({
      query: (data) => ({
        url: `${DIFFICULTY_LEVEL_URL}`,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [DIFFICULTY_LEVEL, QUESTION_BANK_DROPDOWN],
    }),
    deleteDifficultyLevel: builder.mutation<ICreateDifficultyLevelApiResponse, string | undefined>({
      query: (id) => ({
        url: `${DIFFICULTY_LEVEL_URL}/${id}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [DIFFICULTY_LEVEL, QUESTION_BANK_DROPDOWN],
    }),
    updateDifficultyLevel: builder.mutation<ICreateDifficultyLevelApiResponse, IDifficultyLevelApiEditRequest>({
      query: ({ id, data }) => ({
        url: `${DIFFICULTY_LEVEL_URL}/${id}`,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [QUESTION_BANK_LIST, QUESTION_BANK_DROPDOWN, DIFFICULTY_LEVEL],
    }),
    showDifficultyLevel: builder.query<ICreateDifficultyLevelApiResponse, IFetchQuestionBankRequest>({
      query: ({ uid }) => ({
        url: `${DIFFICULTY_LEVEL_URL}/${uid}`,
        method: GET,
      }),
    }),
    fetchQuestionType: builder.query<IQuestionTypeListResponse, IQuestionTypeListRequest>({
      query: (data) => ({
        url: SYSTEM_CONSTANTS,
        method: GET,
        data,
      }),
    }),
  }),
});

export const {
  useFetchQuestionBankListQuery,
  useFetchQuestionBankDropdownListQuery,
  useCreateQuestionBankMutation,
  useUpdateQuestionBankMutation,
  useDeleteQuestionBankMutation,
  useShowQuestionBankQuery,
  useFetchDifficultyLevelListQuery,
  useAddDifficultyLevelMutation,
  useDeleteDifficultyLevelMutation,
  useUpdateDifficultyLevelMutation,
  useShowDifficultyLevelQuery,
  useFetchQuestionTypeQuery,
} = questionBankApi;

export default questionBankApi;
