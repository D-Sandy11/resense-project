/* eslint-disable @typescript-eslint/no-explicit-any */
import { PROGRAM_TYPES } from "@/features/Settings/constants";
import ProgramInfoModal from "../../SharedComponents/ProgramInfoModal";
import { useFetchProgramStructureConstantsQuery } from "@/features/Settings/AcademicMasters/ProgramStructures/api";
import React, { useEffect, useState } from "react";
import {
  useFetchCommYearOptionsQuery,
  useFetchDepartmentsOptionsQuery,
  useFetchEducationalUnitOptionsQuery,
  useFetchEduLevelFacultyCommYearOptionsQuery,
  useFetchFacultySubFacultyOptionsQuery,
  useFetchParentProgramOptionsQuery,
  useFetchProgramQuery,
  useFetchYearOfImplementationOptionsQuery,
  useValidateProgramNameMutation,
} from "../../api";
import { FORM_KEYS } from "../../constants";
import { IErrorResponse } from "@/features/Settings/settings";
import { RootState } from "@/redux/store";
import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";
import { AntdFlex, AntdForm, AntdTypography, AntdUpload, UploadChangeParam, UploadFile } from "@/core/AntdWrappers";
import { skipToken } from "@reduxjs/toolkit/query";
import { setNotification } from "@/shared/Notification/slice";
import { ERROR } from "@/utils/constants/appConstants";
import translator from "@/i18n/translator";
import { DeleteOutlined, EyeOutlined, PaperClipOutlined } from "@/core/AntdIconsWrappers";
import { s3ClientSingleton } from "@/shared/DigitalOceanDocsUtils/Containers/S3Client";

const {
  PROGRAM_NAME,
  SUB_FACULTY_OF_STUDY,
  FACULTY_OF_STUDY,
  IS_BLUNODE_PROGRAM_CODE,
  BLUNODE_PROGRAM_CODE,
  EDUCATION_LEVEL,
  COMMENCEMENT_YEAR,
  YEAR_OF_IMPLEMENTATION,
  DEPARTMENT,
  DOCUMENT,
  MAP_TO_PARENT_PROGRAM,
} = FORM_KEYS;

const ProgramInfoContainer: React.FC<any> = ({ form }) => {
  const dispatch = useAppDispatch();

  const [facultyDisabled, setFacultyDisabled] = useState(true);

  const maxSizeMB = 5;
  const maxSizeBytes = maxSizeMB * 1024 * 1024;

  //blunode Program code value
  const selectedBlunodeProgramCode = AntdForm.useWatch(IS_BLUNODE_PROGRAM_CODE, form);
  const selectedEducationLevel = AntdForm.useWatch(EDUCATION_LEVEL, form);
  const selectedDepartment = AntdForm.useWatch(DEPARTMENT, form);
  const selectedSubFacultyOfStudy = AntdForm.useWatch(SUB_FACULTY_OF_STUDY, form);
  const selectedParentProgram = AntdForm.useWatch(MAP_TO_PARENT_PROGRAM, form);
  const selectedCommencementYear = AntdForm.useWatch(COMMENCEMENT_YEAR, form);
  const selectedDocument = AntdForm.useWatch(DOCUMENT, form);

  const {
    data: {
      attributes: { org_uid, organisation_type },
    },
  } = useAppSelector((state: RootState) => state.login);

  // Query to fetch Educational Units data
  const { data: educationalUnits } = useFetchEducationalUnitOptionsQuery({ type: "f" });

  // Query to fetch system constants
  const { data: systemConstantsData } = useFetchProgramStructureConstantsQuery({
    value: [PROGRAM_TYPES],
  });

  // Query to fetch Education level data
  const { data: educationLevelAndCommencementYear } = useFetchEduLevelFacultyCommYearOptionsQuery({});

  // Query to fetch Departments data
  const { data: departmentsData } = useFetchDepartmentsOptionsQuery(
    selectedEducationLevel ? { edu_level: selectedEducationLevel } : skipToken,
  );

  // Query to fetch Commencement year  data
  const { data: commencementYearData } = useFetchCommYearOptionsQuery({ org_uid: org_uid });

  // Query to fetch parent program options data
  const { data: parentProgramOptionData } = useFetchParentProgramOptionsQuery(
    selectedEducationLevel ? { sub_type: "department", edu_level: selectedEducationLevel } : skipToken,
  );

  // Query to fetch parent program data
  const { data: parentProgramData } = useFetchProgramQuery(
    selectedParentProgram && selectedParentProgram !== "NA"
      ? {
          uid: selectedParentProgram,
        }
      : skipToken,
  );

  // Query to fetch faculty subfaculty data
  const { data: facultySubFacultyData, isFetching } = useFetchFacultySubFacultyOptionsQuery(
    selectedDepartment ? { dept_uid: selectedDepartment } : skipToken,
  );

  // Query to fetch Year of implementation data
  const { data: yearOfImplementationData } = useFetchYearOfImplementationOptionsQuery(
    selectedCommencementYear
      ? {
          year: selectedCommencementYear,
        }
      : skipToken,
  );

  const programTypesOptions = systemConstantsData?.data?.[PROGRAM_TYPES];
  const facultyData = facultySubFacultyData?.data || [];
  const parentProgram = parentProgramData?.data?.attributes;

  console.log(parentProgram);

  //parent program options with NA value
  const parentProgramOptions = parentProgramOptionData?.data?.program_list
    ? [...parentProgramOptionData.data.program_list, { value: "NA", label: "NA" }]
    : [{ value: "NA", label: "NA" }];

  // validate program name
  const [validateProgramNameMutation] = useValidateProgramNameMutation();

  //Handle on program change
  const handleOnProgramName = async (event: any) => {
    const programName = event.target.value;
    const response = await validateProgramNameMutation({ column_name: PROGRAM_NAME, column_value: programName });

    if (response?.data?.success) {
      form.setFieldValue(PROGRAM_NAME, programName);
    } else {
      const error = response.error as IErrorResponse;
      form.setFields([
        {
          name: PROGRAM_NAME,
          errors: [`${error.data.base[0] || "Something went wrong"}`],
        },
      ]);
    }
  };

  //Handle on program change
  const handleOnManualProgramCode = async (event: any) => {
    const programCode = event.target.value;
    const response = await validateProgramNameMutation({
      column_name: BLUNODE_PROGRAM_CODE,
      column_value: programCode,
    });

    if (response?.data?.success) {
      form.setFieldValue(BLUNODE_PROGRAM_CODE, programCode);
    } else {
      const error = response.error as IErrorResponse;
      form.setFields([
        {
          name: BLUNODE_PROGRAM_CODE,
          errors: [`${error.data.base[0] || "Something went wrong"}`],
        },
      ]);
    }
  };

  //Handle on Education level change
  const handleOnEducationlevelChange = () => {
    form.setFieldsValue({
      [DEPARTMENT]: undefined,
      [FACULTY_OF_STUDY]: undefined,
      [SUB_FACULTY_OF_STUDY]: undefined,
    });
    setFacultyDisabled(false);
  };

  //Handle on Department change
  const handleOnDepartmentChange = () => {
    form.setFieldsValue({
      [FACULTY_OF_STUDY]: undefined,
      [SUB_FACULTY_OF_STUDY]: undefined,
    });

    if (facultyData && facultyData?.length > 0) {
      updateFacultyAndSubFaculty(facultyData);
    }
  };

  const updateFacultyAndSubFaculty = (facultyData: any) => {
    form.setFieldsValue({
      [FACULTY_OF_STUDY]: facultyData[0]?.value,
    });
    setFacultyDisabled(true);

    // Check if there's only one sub-faculty and set it as default
    if (facultyData[0]?.sub_faculties?.length === 1) {
      form.setFieldsValue({
        [SUB_FACULTY_OF_STUDY]: facultyData[0]?.sub_faculties[0]?.value,
      });
    }
  };

  const handleOnCommencementYearChange = () => {
    form.setFieldsValue({ [YEAR_OF_IMPLEMENTATION]: null });
  };

  const handleRemoveFile = () => {
    form.setFieldsValue({
      [DOCUMENT]: null,
    });
  };

  const handleViewFileClick = (file: any) => {
    const filePath = file?.originFileObj ? file?.originFileObj?.attributes.url : file?.attributes.url;
    s3ClientSingleton.viewFile(filePath);
  };

  const onFileChange = (info: UploadChangeParam<UploadFile<File>>) => {
    const fileList: any = info.fileList;

    form.setFieldsValue({
      [DOCUMENT]: {
        uid: fileList[0].uid,
        name: fileList[0].name,
        status: fileList[0].status ?? "done",
        originFileObj: fileList[0].originFileObj as File,
      },
    });
  };

  const beforeUpload = (file: File) => {
    if (file.size > maxSizeBytes) {
      dispatch(
        setNotification({
          type: ERROR,
          message: `${file.name} ${translator("erpCoordinator.beforeUploadMsg")} ${maxSizeMB} MB.`,
        }),
      );
      return AntdUpload.LIST_IGNORE; // This will prevent the file from being added to the list
    }
    return false;
  };

  const customItemRender = () => {
    return (
      selectedDocument && (
        <>
          <AntdFlex
            className="rs-upload-list ant-upload-list-item ant-upload-list-item-done p-0.5"
            align="middle"
            gap="middle"
            key={selectedDocument.name ? selectedDocument.name : selectedDocument?.attributes?.file_name}
          >
            <AntdFlex className="flex-1">
              <AntdFlex align="middle" gap="small">
                <PaperClipOutlined style={{ marginRight: 8 }} />
                <AntdTypography.Text className="fs-4">
                  {selectedDocument.name ? selectedDocument.name : selectedDocument?.attributes?.file_name}
                </AntdTypography.Text>
              </AntdFlex>
            </AntdFlex>
            <AntdFlex>
              <AntdFlex align="middle" gap="small">
                {!selectedDocument.name && <EyeOutlined onClick={() => handleViewFileClick(selectedDocument)} />}
                <DeleteOutlined onClick={() => handleRemoveFile()} />
              </AntdFlex>
            </AntdFlex>
          </AntdFlex>
        </>
      )
    );
  };

  // Effect to update form fields when data is fetched
  useEffect(() => {
    if (facultyData && !isFetching) {
      updateFacultyAndSubFaculty(facultyData);
    }
  }, [facultyData, isFetching]);

  return (
    <ProgramInfoModal
      programTypesOptions={programTypesOptions}
      departmentOptions={departmentsData?.data}
      eduLevelOptions={educationLevelAndCommencementYear?.data?.edu_level}
      facultiesOptions={facultyData}
      subFacultiesOptions={facultyData[0]?.sub_faculties}
      commencementYearOptions={commencementYearData?.data?.academic_years_dropdown}
      parentProgramOptions={parentProgramOptions}
      educationalUnitOptions={educationalUnits?.data?.educational_unit_list}
      yearOfImplementationOptions={yearOfImplementationData?.data?.academic_years_dropdown}
      handleOnProgramName={handleOnProgramName}
      handleOnEducationlevelChange={handleOnEducationlevelChange}
      handleOnDepartmentChange={handleOnDepartmentChange}
      handleOnCommencementYearChange={handleOnCommencementYearChange}
      handleOnManualProgramCode={handleOnManualProgramCode}
      beforeUpload={beforeUpload}
      onFileChange={onFileChange}
      facultyDisabled={facultyDisabled}
      orgType={organisation_type}
      selectedBlunodeProgramCode={selectedBlunodeProgramCode}
      selectedEducationLevel={selectedEducationLevel}
      selectedSubFacultyOfStudy={selectedSubFacultyOfStudy}
      customItemRender={customItemRender}
      isCreate={true}
    />
  );
};

export default ProgramInfoContainer;
