/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { skipToken } from "@reduxjs/toolkit/query";

import { RootState } from "@/redux/store";
import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";
import {
  AntdButton,
  AntdFlex,
  AntdForm,
  AntdTypography,
  AntdUpload,
  UploadChangeParam,
  UploadFile,
} from "@/core/AntdWrappers";
import { PaperClipOutlined } from "@/core/AntdIconsWrappers";
import { setNotification } from "@/shared/Notification/slice";

import ProgramInfoModal from "../../Shared/components/ProgramInfoModal";

import { useFetchProgramStructureConstantsQuery } from "@/features/Settings/AcademicMasters/ProgramStructures/api";
import {
  useFetchBosProgramDataQuery,
  //programApi
  useFetchCommYearOptionsQuery,
  useFetchEducationalUnitOptionsQuery,
  useFetchEduLevelFacultyCommYearOptionsQuery,
  useFetchFacultySubFacultyOptionsQuery,
  useFetchParentProgramOptionsQuery,
  useFetchProgramListQuery,
  useFetchProgramQuery,
  useFetchYearOfImplementationOptionsQuery,
  useValidateProgramNameMutation,
} from "../../api";

import { FORM_KEYS, INSTITUTE, MAX_FILE_SIZE, PROGRAM_STATUS } from "../../constants";
import { NA, PROGRAM_TYPES } from "@/features/Settings/constants";
import { ERROR } from "@/utils/constants/appConstants";
import {
  IBluNodeCodeErrorResponse,
  IInstituteCodeErrorResponse,
  IProgramNameErrorResponse,
} from "@/features/Settings/settings";

import translator from "@/i18n/translator";
//import { APIContext } from ".";
import { DELETE_BUTTON } from "@/assets/all-svg";
//import { IUploadedFile } from "../../program";
import { s3ClientSingleton } from "@/shared/DigitalOceanDocsUtils/Containers/S3Client";
import { useDeleteDocumentsMutation } from "@/shared/DigitalOceanDocsUtils/api";
import { processProgramQualTitle, updatedFormValuesOnBosChange } from "../../utils";

const {
  PROGRAM_NAME,
  SUB_FACULTY_OF_STUDY,
  FACULTY_OF_STUDY,
  EDUCATIONAL_UNIT,
  DEPARTMENT,
  IS_BLUNODE_PROGRAM_CODE,
  BLUNODE_PROGRAM_CODE,
  EDUCATION_LEVEL,
  COMMENCEMENT_YEAR,
  YEAR_OF_IMPLEMENTATION,
  DOCUMENT,
  MAP_TO_PARENT_PROGRAM,
  INSTITUTE_PROGRAM_CODE,
  CBCS_OR_ELECTIVE_COURSE,
  IS_MAP_TO_BOS_PROGRAM,
  BOS_PROGRAM,
} = FORM_KEYS;

interface IProgramInfoContainer {
  form: any;
  isDraft: boolean | undefined;
  status: string | undefined;
  isViewMode: boolean;
  uid: string | undefined;
}
const InstituteProgramInfoContainer: React.FC<IProgramInfoContainer> = ({ form, isDraft, status, isViewMode }) => {
  const dispatch = useAppDispatch();

  //const apiData = useContext(APIContext);

  const isActiveStatus = status === PROGRAM_STATUS.ACTIVE;
  const isInactiveStatus = status === PROGRAM_STATUS.CLOSED;

  const maxSizeMB = MAX_FILE_SIZE;
  const maxSizeBytes = maxSizeMB * 1024 * 1024;

  //Selected form field values
  const selectedBlunodeProgramCode = AntdForm.useWatch(IS_BLUNODE_PROGRAM_CODE, form);
  const selectedEducationLevel = AntdForm.useWatch(EDUCATION_LEVEL, form);
  const selectedFacultyOfStudy = AntdForm.useWatch(FACULTY_OF_STUDY, form);
  const selectedSubFacultyOfStudy = AntdForm.useWatch(SUB_FACULTY_OF_STUDY, form);
  const selectedParentProgram = AntdForm.useWatch(MAP_TO_PARENT_PROGRAM, form);
  const selectedCommencementYear = AntdForm.useWatch(COMMENCEMENT_YEAR, form);
  const selectedDocument = AntdForm.useWatch(DOCUMENT, form);
  const selectedIsMapToBosProgram = AntdForm.useWatch(IS_MAP_TO_BOS_PROGRAM, form);
  const selectedBosProgram = AntdForm.useWatch(BOS_PROGRAM, form);
  const isCBCSEnabled = AntdForm.useWatch(CBCS_OR_ELECTIVE_COURSE, form);
  // const selectedEducationalUnit = AntdForm.useWatch(EDUCATIONAL_UNIT, form);

  // const is_child_program = selectedParentProgram == "NA" ? false : true;

  // Fetch login details from reducer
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

  // const { data: bosProgramDropdownList } = useFetchProgramListQuery({
  //   edu_unit_uid: selectedEducationalUnit,
  //   edu_level: selectedEducationLevel,
  //   type: "bos_program",
  //   ...(is_child_program && {
  //     is_child_program: is_child_program,
  //     parent_program_uid: selectedParentProgram,
  //   }),
  // });

  const { data: bosProgramDropdownList } = useFetchProgramListQuery({ all_bos_programs: true, type: "f" });

  // Query to fetch Education level data
  const { data: educationLevelAndCommencementYear } = useFetchEduLevelFacultyCommYearOptionsQuery({});

  // Query to fetch Commencement year  data
  const { data: commencementYearData } = useFetchCommYearOptionsQuery({ org_uid: org_uid });

  // Query to fetch parent program options data
  const { data: parentProgramOptionData } = useFetchParentProgramOptionsQuery(
    selectedEducationLevel ? { sub_type: INSTITUTE, edu_level: selectedEducationLevel } : skipToken,
  );

  // Query to fetch parent program data
  const {
    data: parentProgramData,
    isFetching: isParentProgramFetching,
    refetch,
  } = useFetchProgramQuery(
    selectedParentProgram && selectedParentProgram !== NA
      ? {
          uid: selectedParentProgram,
        }
      : skipToken,
  );

  // Query to fetch faculty subfaculty data
  const { data: facultySubFacultyData } = useFetchFacultySubFacultyOptionsQuery({});

  // Query to fetch Year of implementation data
  const { data: yearOfImplementationData } = useFetchYearOfImplementationOptionsQuery(
    selectedCommencementYear
      ? {
          year: selectedCommencementYear,
        }
      : skipToken,
  );

  const { data: selectedBosProgramData, isFetching: isBosProgramFetching } = useFetchBosProgramDataQuery(
    selectedBosProgram
      ? {
          uid: selectedBosProgram,
        }
      : skipToken,
  );

  //fetch docs
  // const { data: documentList } = useListDocumentsQuery(
  //   apiData
  //     ? {
  //         org_uid: org_uid,
  //         resourceable_type: PROGRAM_TYPE,
  //         resourceable_id: apiData.uid,
  //       }
  //     : skipToken,
  // );

  // useEffect(() => {
  //   if (apiData) {
  //     form.setFieldValue(DOCUMENT, documentList?.data);
  //   }
  // }, [documentList, form]); // Depend on `documentList` and `form` to update the form value when documentList changes

  const [deleteDocuments] = useDeleteDocumentsMutation();

  const programTypesOptions = systemConstantsData?.data?.[PROGRAM_TYPES];
  const facultyData = facultySubFacultyData?.data || [];
  const parentProgram = parentProgramData?.data?.attributes;
  const subFacultiesOptions = facultyData.find((faculty: any) => faculty.value === selectedFacultyOfStudy);

  //parent program options with NA value
  const parentProgramOptions = parentProgramOptionData?.data?.program_list
    ? [...parentProgramOptionData.data.program_list, { value: NA, label: NA }]
    : [{ value: NA, label: NA }];

  // validate program name
  const [validateProgramNameMutation] = useValidateProgramNameMutation();

  //Handle on program change
  const handleOnProgramName = async (event: { target: { value: string } }) => {
    const programName = event.target.value;
    const response = await validateProgramNameMutation({ column_name: PROGRAM_NAME, column_value: programName });

    if (response?.data?.success) {
      form.setFieldValue(PROGRAM_NAME, programName);
    } else {
      const error = response.error as IProgramNameErrorResponse;
      form.setFields([
        {
          name: PROGRAM_NAME,
          errors: [`${error.data.name[0] || "Something went wrong"}`],
        },
      ]);
    }
  };

  //Handle on program change
  const handleOnManualProgramCode = async (event: { target: { value: string } }) => {
    const programCode = event.target.value;
    const response = await validateProgramNameMutation({
      column_name: BLUNODE_PROGRAM_CODE,
      column_value: programCode,
    });

    if (response?.data?.success) {
      form.setFieldValue(BLUNODE_PROGRAM_CODE, programCode);
    } else {
      const error = response.error as IBluNodeCodeErrorResponse;
      form.setFields([
        {
          name: BLUNODE_PROGRAM_CODE,
          errors: [`${error.data.blunode_program_code[0] || "Something went wrong"}`],
        },
      ]);
    }
  };

  //Handle on program change
  const handleOnInstituteProgramCode = async (event: { target: { value: string } }) => {
    const instituteCode = event.target.value;

    if (instituteCode !== "") {
      const response = await validateProgramNameMutation({
        column_name: INSTITUTE_PROGRAM_CODE,
        column_value: instituteCode,
      });

      if (response?.data?.success) {
        form.setFieldValue(INSTITUTE_PROGRAM_CODE, instituteCode);
      } else {
        const error = response.error as IInstituteCodeErrorResponse;
        form.setFields([
          {
            name: INSTITUTE_PROGRAM_CODE,
            errors: [`${error.data.institute_program_code[0] || "Something went wrong"}`],
          },
        ]);
      }
    }
  };

  //Handle on Education level change
  const handleOnEducationlevelChange = () => {
    form.setFieldsValue({
      [FACULTY_OF_STUDY]: "",
      [SUB_FACULTY_OF_STUDY]: "",
      [MAP_TO_PARENT_PROGRAM]: NA,
    });
  };

  //Handle on Education level change
  const handleOnFacultyChange = (value: string) => {
    if (facultyData) {
      const foundObject = facultyData.find((faculty: any) => faculty.value === value);

      form.setFieldsValue({
        [SUB_FACULTY_OF_STUDY]: "",
      });

      if (foundObject?.sub_faculties?.length === 1) {
        form.setFieldsValue({
          [SUB_FACULTY_OF_STUDY]: foundObject?.sub_faculties[0]?.value,
        });
      }
    }
  };

  //Handle on map to parent change
  const handleOnParentChange = (value: string) => {
    if (value !== NA) {
      refetch();
      form.setFieldsValue({
        [FACULTY_OF_STUDY]: parentProgram[FACULTY_OF_STUDY],
        [SUB_FACULTY_OF_STUDY]: parentProgram[SUB_FACULTY_OF_STUDY],
        [INSTITUTE_PROGRAM_CODE]: parentProgram[INSTITUTE_PROGRAM_CODE],
        [CBCS_OR_ELECTIVE_COURSE]: parentProgram[CBCS_OR_ELECTIVE_COURSE],
      });
    } else {
      //reset INSTITUTE_PROGRAM_CODE, CBCS_OR_ELECTIVE_COURSE
      form.setFieldsValue({
        [FACULTY_OF_STUDY]: "",
        [SUB_FACULTY_OF_STUDY]: "",
        [INSTITUTE_PROGRAM_CODE]: null,
        [CBCS_OR_ELECTIVE_COURSE]: "",
      });
    }
  };

  //handle on commencement year change
  const handleOnCommencementYearChange = () => {
    form.setFieldsValue({ [YEAR_OF_IMPLEMENTATION]: null });
  };

  const [isDeleteDocModalOpen, setIsDeleteDocModalOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState<any>(); //useState<any[]>([]);

  const handleCancelDocModalClick = () => {
    setIsDeleteDocModalOpen(!isDeleteDocModalOpen);
  };

  const toggleDeleteDocModal = () => {
    setIsDeleteDocModalOpen(!isDeleteDocModalOpen);
  };

  const onConfirmDocumentDeleteClick = () => {
    if (currentItem) {
      handleDeleteFile(currentItem.url, currentItem.uid);
      toggleDeleteDocModal();
    }
  };

  const updateFormDataOnBosChange = (selectedBosProgramData: any) => {
    const educationUnits = form.getFieldValue(EDUCATIONAL_UNIT);
    const department = form.getFieldValue(DEPARTMENT);

    const programData = selectedBosProgramData.data?.attributes;
    const processedData = processProgramQualTitle(selectedBosProgramData?.data);

    const newInitialValues = updatedFormValuesOnBosChange(programData, processedData);

    if (!isViewMode && !(isActiveStatus || isInactiveStatus)) {
      form.setFieldsValue(newInitialValues);
    }

    form.setFieldValue(EDUCATIONAL_UNIT, educationUnits);
    form.setFieldValue(DEPARTMENT, department);
  };

  useEffect(() => {
    if (selectedBosProgramData && !isBosProgramFetching) {
      updateFormDataOnBosChange(selectedBosProgramData);
    }
  }, [selectedBosProgramData, isBosProgramFetching, form]);

  // Then modify the function to use attributes:
  const handleRemoveFile = (file: any) => {
    // if (file.name) {
    //   const updatedDocuments = selectedDocument.filter((doc: any) => doc.uid !== file.uid);
    //   form.setFieldValue(DOCUMENT, updatedDocuments);
    // } else {
    setCurrentItem(file);
    toggleDeleteDocModal();
    // }
  };

  const deleteSingleDocumentFromDB = async (documentUid: string) => {
    try {
      const deleteApiCallResponse = await deleteDocuments(documentUid);
      if (deleteApiCallResponse) {
        form.setFieldsValue({
          [DOCUMENT]: form.getFieldValue([DOCUMENT])?.filter((doc: any) => doc?.uid != documentUid),
        });
      }
    } catch (error) {
      console.error("Document delete failed", error);
    }
  };

  const deleteDocumentFromDigitalOcean = async (filePath: string) => {
    const deleteFromDigitalOceanResponse = await s3ClientSingleton.deleteFile(filePath);

    return deleteFromDigitalOceanResponse;
  };

  const handleDeleteFile = async (filePath: string, documentUid: string) => {
    const deleteFromDigitalOceanResponse = await deleteDocumentFromDigitalOcean(filePath);
    if (deleteFromDigitalOceanResponse) {
      await deleteSingleDocumentFromDB(documentUid);
    }
  };

  const onFileChange = (info: UploadChangeParam<UploadFile<File>>) => {
    const { fileList } = info;
    // Map the fileList to an array of file objects that we want to store in the form
    const formattedFileList = fileList.map((file) => ({
      uid: file.uid,
      name: file.name,
      status: file.status ?? "done",
      originFileObj: file.originFileObj as File,
    }));

    // Set the form field to the formatted file list
    form.setFieldsValue({
      [DOCUMENT]: formattedFileList,
    });
  };

  //File validations before file upload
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

  // Custom file list renderer for upload file field
  const customItemRender = () => {
    if (!selectedDocument || selectedDocument.length === 0) return null;

    return selectedDocument.map((file: any) => (
      <AntdFlex
        className="rs-upload-list ant-upload-list-item ant-upload-list-item-done p-0.5"
        align="middle"
        gap="middle"
        key={file.uid}
      >
        <AntdFlex className="flex-1">
          <AntdFlex align="middle" gap="small">
            <PaperClipOutlined style={{ marginRight: 8 }} />
            <AntdTypography.Text className="fs-4">{file.name}</AntdTypography.Text>
          </AntdFlex>
        </AntdFlex>
        <AntdFlex>
          {!isViewMode && (
            <AntdButton
              type="text"
              className="p-0.5"
              style={{ position: "absolute", right: "12px" }}
              onClick={() => handleRemoveFile(file)}
            >
              <DELETE_BUTTON />
            </AntdButton>
          )}
        </AntdFlex>
      </AntdFlex>
    ));
  };

  const handleBlunodeProgramChanged = () => {
    form.setFieldValue(BLUNODE_PROGRAM_CODE, "");
  };

  // Effect to update dependent fields when parentProgramData is fetched
  useEffect(() => {
    if (parentProgramData && !isParentProgramFetching && selectedParentProgram !== NA) {
      handleOnParentChange(selectedParentProgram);
    }
  }, [parentProgramData, isParentProgramFetching, selectedParentProgram]);

  return (
    <ProgramInfoModal
      programTypesOptions={programTypesOptions}
      eduLevelOptions={educationLevelAndCommencementYear?.data?.edu_level}
      facultiesOptions={facultyData}
      subFacultiesOptions={subFacultiesOptions?.sub_faculties || []}
      commencementYearOptions={commencementYearData?.data?.academic_years_dropdown}
      parentProgramOptions={parentProgramOptions}
      educationalUnitOptions={educationalUnits?.data?.educational_unit_list}
      yearOfImplementationOptions={yearOfImplementationData?.data?.academic_years_dropdown}
      handleOnProgramName={handleOnProgramName}
      handleOnEducationlevelChange={handleOnEducationlevelChange}
      handleOnCommencementYearChange={handleOnCommencementYearChange}
      handleOnManualProgramCode={handleOnManualProgramCode}
      handleOnInstituteProgramCode={handleOnInstituteProgramCode}
      handleOnParentChange={handleOnParentChange}
      handleOnFacultyChange={handleOnFacultyChange}
      beforeUpload={beforeUpload}
      onFileChange={onFileChange}
      orgType={organisation_type}
      selectedBlunodeProgramCode={selectedBlunodeProgramCode}
      selectedEducationLevel={selectedEducationLevel}
      selectedSubFacultyOfStudy={selectedSubFacultyOfStudy}
      customItemRender={customItemRender}
      isDraft={isDraft}
      isEditMode={isActiveStatus || isInactiveStatus}
      isViewMode={isViewMode}
      isDepartment={false}
      handleDeleteFile={handleDeleteFile}
      handleCancelDocModalClick={handleCancelDocModalClick}
      onConfirmDocumentDeleteClick={onConfirmDocumentDeleteClick}
      isDeleteDocModalOpen={isDeleteDocModalOpen}
      status={status}
      handleBlunodeProgramChanged={handleBlunodeProgramChanged}
      selectedDocument={selectedDocument}
      selectedIsMapToBosProgram={selectedIsMapToBosProgram}
      selectedBosProgram={selectedBosProgram}
      bosProgramOptions={bosProgramDropdownList?.data?.program_list}
      isCBCSCheck={isCBCSEnabled}
      form={form}
    />
  );
};

export default InstituteProgramInfoContainer;
