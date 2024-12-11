import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { DELETE, GET, POST, PUT } from "@/utils/constants/apiConstants";
import { ADDRESSES_URLS, EMPLOYEES_URL, REGIONS_URL, TECHNICAL_SKILLS_URL } from "@/utils/constants/urlConstant";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import {
  IEmployeeApiResponseData,
  IUpdateEmployeeBasicDetailsPayload,
  IParamsData,
  IAddressParams,
  IUpdateApprovalsHashPayload,
  IUpdateFreezeUnfreezeHashPayload,
  IFetchTechnicalSkillsRequest,
  IFetchTechnicalSkillsResponse,
  ICreateTechnicalSkillResponse,
  ICreateTechnicalSkillRequest,
  IUpdateTechnicalSkillRequest,
  IUpdateTechnicalSkillResponse,
  IDeleteTechnicalSkillResponse,
  IDeleteTechnicalSkillRequest,
  IFetchTechnicalSkillResponse,
  IFetchTechnicalSkillRequest,
} from "./EmployeeDetails";

import { IEmployeeApiResponse } from "@/features/Employees/EmployeesRecords/employeeRecord";
import {
  IAddressCreatePayload,
  IAddressUpdatePayload,
  ICreateAddressResponse,
  IFetchAddressApiResponse,
} from "./Address/Address";
import {
  IFetchRegionResponse,
  IFetchStatesRequest,
  IFetchStatesResponse,
} from "@/features/Settings/UniversityOrInstitute/universityOrInstitute";

const { EMPLOYEE_BASIC_DETAILS } = API_TAG_TYPES;
const { ADDRESS_URL } = ADDRESSES_URLS;

const employeeBasicDetailsApi = createApi({
  reducerPath: "employeeBasicDetailsApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [EMPLOYEE_BASIC_DETAILS],
  endpoints: (builder) => ({
    fetchEmployeeBasicDetails: builder.query<IEmployeeApiResponseData, { employeeUId: string }>({
      query: ({ employeeUId }) => ({
        url: `${EMPLOYEES_URL}/${employeeUId}`,
        method: GET,
      }),
      providesTags: [EMPLOYEE_BASIC_DETAILS],
    }),

    updateBasicDetails: builder.mutation<
      IEmployeeApiResponseData,
      { uid: string; employee: IUpdateEmployeeBasicDetailsPayload }
    >({
      query: ({ uid, employee }) => ({
        url: `${EMPLOYEES_URL}/${uid}`,
        method: PUT,
        data: { employee: employee },
        showSuccesNotification: true,
      }),
      invalidatesTags: [EMPLOYEE_BASIC_DETAILS],
    }),

    getEmployeeListData: builder.query<IEmployeeApiResponse, IParamsData>({
      query: ({ currentPage, pageSize }) => ({
        url: `${EMPLOYEES_URL}?page=${currentPage}&per_page=${pageSize}`,
        method: GET,
      }),
      providesTags: [EMPLOYEE_BASIC_DETAILS],
    }),

    fetchAddressesData: builder.query<IFetchAddressApiResponse, IAddressParams>({
      query: ({ userOrgUid }) => ({
        url: `${ADDRESS_URL}/${userOrgUid}?addressable_type=UserOrg`,
        method: GET,
      }),
      providesTags: [EMPLOYEE_BASIC_DETAILS],
    }),

    fetchCountryData: builder.query<IFetchRegionResponse, void>({
      query: () => ({
        url: REGIONS_URL,
        method: GET,
      }),
    }),

    fetchStatesData: builder.query<IFetchStatesResponse, IFetchStatesRequest>({
      query: (data) => ({
        url: REGIONS_URL,
        method: GET,
        data,
      }),
    }),

    createAddressData: builder.mutation<ICreateAddressResponse, IAddressCreatePayload>({
      query: (data) => ({
        url: `${ADDRESS_URL}`,
        method: POST,
        data: { address: data },
        showSuccesNotification: true,
      }),
      invalidatesTags: [EMPLOYEE_BASIC_DETAILS],
    }),

    updateAddressData: builder.mutation<ICreateAddressResponse, { uid: string; addressData: IAddressUpdatePayload }>({
      query: ({ uid, addressData }) => ({
        url: `${ADDRESS_URL}/${uid}`,
        method: PUT,
        data: { address: addressData },
        showSuccesNotification: true,
      }),
      invalidatesTags: [EMPLOYEE_BASIC_DETAILS],
    }),

    updateToggleVerifiedData: builder.mutation<IEmployeeApiResponseData, IUpdateApprovalsHashPayload>({
      query: ({ uid, employee }) => ({
        url: `${EMPLOYEES_URL}/${uid}`,
        method: PUT,
        data: { employee: employee },
        showSuccesNotification: true,
      }),
      invalidatesTags: [EMPLOYEE_BASIC_DETAILS],
    }),

    updateToggleFreezeData: builder.mutation<IEmployeeApiResponseData, IUpdateFreezeUnfreezeHashPayload>({
      query: ({ uid, employee }) => ({
        url: `${EMPLOYEES_URL}/${uid}`,
        method: PUT,
        data: { employee: employee },
        showSuccesNotification: true,
      }),
      invalidatesTags: [EMPLOYEE_BASIC_DETAILS],
    }),

    // Technical Skill
    fetchTechnicalSkillsData: builder.query<IFetchTechnicalSkillsResponse, IFetchTechnicalSkillsRequest>({
      query: ({ employee_uid }) => ({
        url: `${TECHNICAL_SKILLS_URL}?employee_uid=${employee_uid}`,
        method: GET,
      }),
    }),

    createTechnicalSkill: builder.mutation<ICreateTechnicalSkillResponse, ICreateTechnicalSkillRequest>({
      query: (data) => ({
        url: `${TECHNICAL_SKILLS_URL}`,
        method: POST,
        data: data,
        showSuccesNotification: true,
      }),
    }),

    updateTechnicalSkill: builder.mutation<IUpdateTechnicalSkillResponse, IUpdateTechnicalSkillRequest>({
      query: ({ uid, data }) => ({
        url: `${TECHNICAL_SKILLS_URL}/${uid}`,
        method: PUT,
        data: { technical_skill: data },
        showSuccesNotification: true,
      }),
    }),

    deleteTechnicalSkill: builder.mutation<IDeleteTechnicalSkillResponse, IDeleteTechnicalSkillRequest>({
      query: ({ uid }) => ({
        url: `${TECHNICAL_SKILLS_URL}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
    }),

    fetchTechnicalSkill: builder.query<IFetchTechnicalSkillResponse, IFetchTechnicalSkillRequest>({
      query: ({ uid }) => ({
        url: `${TECHNICAL_SKILLS_URL}/${uid}`,
        method: GET,
      }),
    }),

    // updateAddressData: builder.mutation<IAddressUpdatePayload, { uid: string; address: IAddressUpdatePayload }>,({
    //   query: ({ uid, employee }) => ({
    //     url: `${EMPLOYEES_URL}/${uid}`,
    //     method: PUT,
    //     data: { employee: employee },
    //     showSuccesNotification: true,
    //   }),
    //   invalidatesTags: [EMPLOYEE_BASIC_DETAILS],
    // }),
  }),
});

export const {
  useFetchEmployeeBasicDetailsQuery,
  useUpdateBasicDetailsMutation,
  useGetEmployeeListDataQuery,
  useFetchAddressesDataQuery,
  useFetchCountryDataQuery,
  useFetchStatesDataQuery,
  useCreateAddressDataMutation,
  useUpdateAddressDataMutation,
  useUpdateToggleVerifiedDataMutation,
  useUpdateToggleFreezeDataMutation,
  useFetchTechnicalSkillsDataQuery,
  useCreateTechnicalSkillMutation,
  useUpdateTechnicalSkillMutation,
  useDeleteTechnicalSkillMutation,
  useFetchTechnicalSkillQuery,
} = employeeBasicDetailsApi;

export default employeeBasicDetailsApi;
