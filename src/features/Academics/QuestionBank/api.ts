import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { GET, POST, PUT } from "@/utils/constants/apiConstants";
import { QUESTION_BANK_DROPDOWN_URL, QUESTION_BANK_URL } from "@/utils/constants/urlConstant";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import {
  IFetchQuestionBankRequest,
  IParamsData,
  IQuestionBankApiEditRequest,
  IQuestionBankApiRequestData,
  IQuestionBankApiResponse,
  IQuestionBankDropdownApiResponse,
  IQuestionBankShowApiResponse,
} from "./QuestionBank";
import { DELETE } from "./constant";

const { QUESTION_BANK_LIST, QUESTION_BANK_DROPDOWN } = API_TAG_TYPES;

const questionBankApi = createApi({
  reducerPath: "questionBankApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [QUESTION_BANK_LIST, QUESTION_BANK_DROPDOWN],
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
    }),

    createQuestionBank: builder.mutation<void, IQuestionBankApiRequestData>({
      query: (data) => ({
        url: QUESTION_BANK_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [QUESTION_BANK_LIST, QUESTION_BANK_DROPDOWN],
    }),
    updateQuestionBank: builder.mutation<IQuestionBankShowApiResponse, IQuestionBankApiEditRequest>({
      query: ({ id, data }) => ({
        url: `${QUESTION_BANK_URL}/${id}`,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [QUESTION_BANK_LIST, QUESTION_BANK_DROPDOWN],
    }),
    deleteQuestionBank: builder.mutation<IQuestionBankApiResponse, string | undefined>({
      query: (id) => ({
        url: `${QUESTION_BANK_URL}/${id}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [QUESTION_BANK_LIST, QUESTION_BANK_DROPDOWN],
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
} = questionBankApi;

export default questionBankApi;
