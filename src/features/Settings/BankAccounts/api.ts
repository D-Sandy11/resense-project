import { createApi } from "@reduxjs/toolkit/query/react";

import axiosBaseQuery from "@/axiosconfig/baseQuery";

import {
  IAddBankAccount,
  IBankAccountListResponse,
  IBankAccountResponse,
  IEducationalUnitResponse,
  IFetchBankRequest,
  ISelectListResponse,
  IUpdateBankAccount,
  MutationResult,
} from "@/features/Settings/BankAccounts/AddBankAccount";
import { GET, POST, PUT, DELETE } from "@/utils/constants/apiConstants";
import { BANK_ACCOUNT_URL, BANK_LIST, EDUCATIONAL_UNIT } from "@/features/Settings/BankAccounts/contants";

const bankAccountApi = createApi({
  reducerPath: "BankAccountApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["bank_accounts", "educationalList"],
  endpoints: (builder) => ({
    addBankAccount: builder.mutation<IBankAccountResponse, IAddBankAccount>({
      query: (data) => ({
        url: BANK_ACCOUNT_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["bank_accounts"],
    }),
    editBankAccount: builder.mutation<IBankAccountResponse, { id: string; bank_account: IUpdateBankAccount }>({
      query: (data) => ({
        url: `${BANK_ACCOUNT_URL}/${data.id}`,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["bank_accounts"],
    }),
    fetchBankAccountDetails: builder.query<IBankAccountListResponse, void>({
      query: (data) => ({
        url: BANK_ACCOUNT_URL,
        method: GET,
        data,
      }),
      providesTags: ["bank_accounts"],
    }),
    showBankAccountDetails: builder.query<IBankAccountResponse, IFetchBankRequest>({
      query: (data) => ({
        url: `${BANK_ACCOUNT_URL}/${data.uid}`,
        method: GET,
        data,
      }),
      providesTags: ["bank_accounts"],
    }),
    deleteBankAccount: builder.mutation<MutationResult, string>({
      query: (id) => ({
        url: `${BANK_ACCOUNT_URL}/${id}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
    }),
    selectList: builder.query<ISelectListResponse, object>({
      query: (data) => ({
        url: BANK_LIST,
        method: GET,
        data,
      }),
    }),
    selectEducationaUnitList: builder.query<IEducationalUnitResponse, object>({
      query: (data) => ({
        url: EDUCATIONAL_UNIT,
        method: GET,
        data,
      }),
      providesTags: ["educationalList"],
    }),
  }),
  refetchOnFocus: true,
});

export const {
  useAddBankAccountMutation,
  useEditBankAccountMutation,
  useFetchBankAccountDetailsQuery,
  useShowBankAccountDetailsQuery,
  useDeleteBankAccountMutation,
  useSelectEducationaUnitListQuery,
  useSelectListQuery,
} = bankAccountApi;

export default bankAccountApi;
