import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "@/axiosconfig/baseQuery";

import { DELETE, GET, POST, PUT } from "@/utils/constants/apiConstants";
import { FACULTY_OF_STUDY_URL, SYSTEM_CONSTANTS } from "@/utils/constants/urlConstant";
import {
  IData,
  IFacultyListResponse,
  ISubFacultyListResponse,
  IParticularFacultyResponse,
} from "@/features/Settings/AcademicMasters/FacultyOfStudy/faculty";

const facultyOfStudyApi = createApi({
  reducerPath: "facultyOfStudyApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["facultyOfStudyList", "particularFacultyOfStudy"],
  endpoints: (builder) => ({
    fetchFacultyOfStudyList: builder.query<IFacultyListResponse, void>({
      query: (data) => ({
        url: FACULTY_OF_STUDY_URL,
        method: GET,
        data,
      }),
      providesTags: ["facultyOfStudyList"],
    }),
    fetchSubFacultyList: builder.query<ISubFacultyListResponse, object>({
      query: (data) => ({
        url: SYSTEM_CONSTANTS,
        // url: `${FACULTY_OF_STUDY_URL}/fetch_sub_faculties_data`,
        method: GET,
        data,
      }),
    }),
    createNewFacultyOfStudy: builder.mutation<void, IData>({
      query: (data) => ({
        url: FACULTY_OF_STUDY_URL,
        method: POST,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["facultyOfStudyList"],
    }),
    updateFacultyOfStudy: builder.mutation<void, { facultyId: string; data: IData }>({
      query: ({ facultyId, data }) => ({
        url: `${FACULTY_OF_STUDY_URL}/${facultyId}`,
        method: PUT,
        data,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["facultyOfStudyList", "particularFacultyOfStudy"],
    }),
    deleteFacultyOfStudy: builder.mutation<void, string>({
      query: (facultyId) => ({
        url: `${FACULTY_OF_STUDY_URL}/${facultyId}`,
        method: DELETE,
        showSuccesNotification: true,
      }),
      invalidatesTags: ["facultyOfStudyList"],
    }),
    fetchParticularFaculty: builder.query<IParticularFacultyResponse, string>({
      query: (facultyId) => ({
        url: `${FACULTY_OF_STUDY_URL}/${facultyId}`,
        method: GET,
      }),
      providesTags: ["particularFacultyOfStudy"],
    }),

    fetchOrgSpecificSubFacultyList: builder.query<ISubFacultyListResponse, void>({
      query: () => ({
        url: `${FACULTY_OF_STUDY_URL}/fetch_sub_faculties_data`,
        method: GET,
      }),
    }),
  }),
});

export const {
  useFetchFacultyOfStudyListQuery,
  useFetchSubFacultyListQuery,
  useCreateNewFacultyOfStudyMutation,
  useUpdateFacultyOfStudyMutation,
  useDeleteFacultyOfStudyMutation,
  useFetchParticularFacultyQuery,
  useFetchOrgSpecificSubFacultyListQuery,
} = facultyOfStudyApi;

export default facultyOfStudyApi;
