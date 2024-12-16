import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { DELETE, GET, POST, PUT } from "@/utils/constants/apiConstants";
import {
  ADDRESSES_URLS,
  DOWNLOAD_TECHNICAL_SKILL,
  DOWNLOAD_TECHNICAL_SKILL_TEMPLATE,
  EMPLOYEES_URL,
  REGIONS_URL,
  TECHNICAL_SKILLS_BULK_IMPORT,
  TECHNICAL_SKILLS_BULK_UPLOAD,
  TECHNICAL_SKILLS_URL,
} from "@/utils/constants/urlConstant";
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
  IDownloadBulkTechnicalSkillRequest,
} from "./EmployeeDetails";

import { IBulkUploadResponse, IEmployeeApiResponse } from "@/features/Employees/EmployeesRecords/employeeRecord";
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

const { EMPLOYEE_BASIC_DETAILS, TECHNICAL_SKILLS } = API_TAG_TYPES;
const { ADDRESS_URL } = ADDRESSES_URLS;

const employeeBasicDetailsApi = createApi({
  reducerPath: "employeeBasicDetailsApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [EMPLOYEE_BASIC_DETAILS, TECHNICAL_SKILLS],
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
      providesTags: [TECHNICAL_SKILLS],
    }),

    createTechnicalSkill: builder.mutation<ICreateTechnicalSkillResponse, ICreateTechnicalSkillRequest>({
      query: (data) => ({
        url: `${TECHNICAL_SKILLS_URL}`,
        method: POST,
        data: data,
        showSuccesNotification: true,
      }),
      invalidatesTags: [TECHNICAL_SKILLS],
    }),

    updateTechnicalSkill: builder.mutation<IUpdateTechnicalSkillResponse, IUpdateTechnicalSkillRequest>({
      query: ({ uid, data }) => ({
        url: `${TECHNICAL_SKILLS_URL}/${uid}`,
        method: PUT,
        data: { technical_skill: data },
        showSuccesNotification: true,
      }),
      invalidatesTags: [TECHNICAL_SKILLS],
    }),

    deleteTechnicalSkill: builder.mutation<IDeleteTechnicalSkillResponse, IDeleteTechnicalSkillRequest>({
      query: ({ uid }) => ({
        url: `${TECHNICAL_SKILLS_URL}/${uid}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: [TECHNICAL_SKILLS],
    }),

    fetchTechnicalSkill: builder.query<IFetchTechnicalSkillResponse, IFetchTechnicalSkillRequest>({
      query: ({ uid }) => ({
        url: `${TECHNICAL_SKILLS_URL}/${uid}`,
        method: GET,
      }),
    }),

    downloadBulkTechnicalSkills: builder.query<Blob, IDownloadBulkTechnicalSkillRequest>({
      query: ({ employee_uid }) => ({
        url: `${DOWNLOAD_TECHNICAL_SKILL}?employee_uid=${employee_uid}`,
        method: GET,
        responseType: "blob",
      }),
    }),

    downloadBulkTechnicalSkillCreateTemplate: builder.query<Blob, void>({
      query: () => ({
        url: `${DOWNLOAD_TECHNICAL_SKILL_TEMPLATE}`,
        method: GET,
        responseType: "blob",
      }),
    }),

    uploadBulkTechnicalSkillsData: builder.mutation<IBulkUploadResponse, { formData: FormData; employee_uid: string }>({
      query: ({ formData, employee_uid }) => ({
        url: `${TECHNICAL_SKILLS_BULK_UPLOAD}?employee_uid=${employee_uid}`,
        method: POST,
        data: formData,
        showSuccesNotification: true,
      }),
    }),

    importBulkTechnicalSkillsData: builder.mutation<IBulkUploadResponse, { formData: FormData; employee_uid: string }>({
      query: ({ formData, employee_uid }) => ({
        url: `${TECHNICAL_SKILLS_BULK_IMPORT}?employee_uid=${employee_uid}`,
        method: POST,
        data: formData,
        showSuccesNotification: true,
      }),
      invalidatesTags: [TECHNICAL_SKILLS],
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
  useLazyDownloadBulkTechnicalSkillsQuery,
  useLazyDownloadBulkTechnicalSkillCreateTemplateQuery,
  useUploadBulkTechnicalSkillsDataMutation,
  useImportBulkTechnicalSkillsDataMutation,
} = employeeBasicDetailsApi;

export default employeeBasicDetailsApi;
