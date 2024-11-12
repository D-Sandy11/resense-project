/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { skipToken } from "@reduxjs/toolkit/query";

import { AntdForm } from "@/core/AntdWrappers";

import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import CustomConfirmDeleteModal from "@/shared/CustomConfirmDeleteModal";
import CloseProgram from "../CloseProgram";
import CustomSpinner from "@/shared/CustomSpinner";

import {
  useCloseProgramMutation,
  useDeleteProgramMutation,
  useFetchCommYearOptionsQuery,
  useFetchDepartmentsOptionsQuery,
  useFetchEduLevelFacultyCommYearOptionsQuery,
  useFetchProgramQuery,
  useFetchYearOfImplementationOptionsQuery,
  useUpdateProgramMutation,
} from "@/features/Settings/Programs/api";
import { useFetchProgramStructureConstantsQuery } from "@/features/Settings/AcademicMasters/ProgramStructures/api";

import { DEPARTMENT, DRAFT, FORM_KEYS, INSTITUTE, PROGRAM_STATUS, PROGRAM_TYPE, UPDATE } from "../../constants";
import { CLOSE_PROGRAM, DELETE, EDIT, EDIT_CLOSE_PROGRAM, PROGRAM_TYPES } from "@/features/Settings/constants";
import { instituteSteps, processProgramQualTitle, programActionList, steps, updatedInitialValues } from "../../utils";
import translator from "@/i18n/translator";
import { IProgramAttributes } from "@/features/Settings/Programs/program";
import { s3ClientSingleton } from "@/shared/DigitalOceanDocsUtils/Containers/S3Client";
import { SCHEMA_NAMES } from "@/shared/DigitalOceanDocsUtils/constants";
import { IDocumentsPathArray } from "@/features/VisionAndMission/UniversityInstituteLevel/univerisity";
import { SUCCESS } from "@/utils/constants/appConstants";
import { useUploadDocumentMutation } from "@/shared/DigitalOceanDocsUtils/api";
import { setNotification } from "@/shared/Notification/slice";

const { COMMENCEMENT_YEAR, CLOSURE_YEAR, EDUCATION_LEVEL } = FORM_KEYS;
interface IActionPopoverContainer {
  item: IProgramAttributes;
  isDepartment: boolean;
}

const ActionPopoverContainer: React.FC<IActionPopoverContainer> = ({ item, isDepartment }) => {
  const isDraft = item?.status === PROGRAM_STATUS.DRAFT;
  const isActive = item?.status === PROGRAM_STATUS.ACTIVE;
  const [loading, setLoading] = useState(false); // Add loading state

  //Fetch login details from the reducer
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  // Maintaining the selected action name
  const [selectedAction, setSelectedAction] = useState<string | null>(null);

  //Create a form instance
  const [form] = AntdForm.useForm();

  const isEdit = selectedAction === EDIT;
  const isClose = selectedAction === CLOSE_PROGRAM;
  const isEditClose = selectedAction === EDIT_CLOSE_PROGRAM;
  const isDelete = selectedAction === DELETE;

  const selectedCommencementYear = AntdForm.useWatch(COMMENCEMENT_YEAR, form);
  const selectedEducationLevel = AntdForm.useWatch(EDUCATION_LEVEL, form);

  const {
    data: {
      attributes: { org_uid },
    },
  } = useAppSelector((state: RootState) => state.login);

  // Query to fetch system constants
  const { data: systemConstantsData } = useFetchProgramStructureConstantsQuery({
    value: [PROGRAM_TYPES],
  });

  // Query to fetch Departments data
  const { data: departmentsData } = useFetchDepartmentsOptionsQuery(
    selectedEducationLevel ? { edu_level: selectedEducationLevel } : skipToken,
  );

  // Query to fetch Education level data
  const { data: educationLevelAndCommencementYear } = useFetchEduLevelFacultyCommYearOptionsQuery({});

  // Query to fetch Commencement year  data
  const { data: commencementYearData } = useFetchCommYearOptionsQuery({ org_uid: org_uid });

  // Query to fetch Year of implementation data
  const { data: yearOfImplementationData } = useFetchYearOfImplementationOptionsQuery(
    selectedCommencementYear
      ? {
          year: selectedCommencementYear,
        }
      : skipToken,
  );

  const dispatch = useAppDispatch();

  // Update program  mutation
  const [updateProgram] = useUpdateProgramMutation();

  //close program mutation
  const [deleteProgram] = useDeleteProgramMutation();

  //delete program mutation
  const [closeProgram] = useCloseProgramMutation();

  //Upload document mutation
  const [uploadDocument] = useUploadDocumentMutation();

  //Query to fetch selected program  data
  const { data, refetch, isLoading } = useFetchProgramQuery(
    (isClose || isEdit || isEditClose) && isModalOpen
      ? {
          uid: item.uid,
        }
      : skipToken,
  );

  const programData = data?.data?.attributes;

  const formName = () => {
    switch (selectedAction) {
      case EDIT:
        return "editProgram";
      case CLOSE_PROGRAM:
        return "closeProgram";
      case DELETE:
        return "deleteProgram";
      default:
        return "deleteProgram";
    }
  };

  //To handle edit program on submit
  const handleOnEditSubmit = async (
    values: any,
    currentStep: any,
    isLastStep: any,
    nextStep: any,
    isDraft: boolean,
    handleCancel: () => void,
  ) => {
    const documentValues = values[FORM_KEYS.DOCUMENT];
    const initialDocuments = programData?.documents || [];

    // Identify new or changed documents by filtering out unchanged ones
    const newOrChangedDocuments = documentValues?.filter(
      (doc: any) =>
        !initialDocuments.some(
          (initialDoc: any) =>
            initialDoc.data.attributes.file_name === doc.name && initialDoc.data.attributes.uid === doc.uid,
        ),
    );

    //Condition for step 2
    if (currentStep === 2) {
      const mergedArray = [];

      for (const key in values) {
        if (Array.isArray(values[key])) {
          const yearRadioKey = `yearRadio${key}`;
          if (key >= "1" && key <= "6" && values[yearRadioKey] === "b_no") {
            continue; // Skip merging this array if yearRadio value is 'b_no'
          }

          if (Array.isArray(values[key])) {
            mergedArray.push(...values[key]);
          }
        }
      }

      const response: any = await updateProgram({
        data: {
          program: {
            multiple_exit: values.multiple_exit,
            program_qual_title: mergedArray,
            sub_type: isDepartment ? DEPARTMENT : INSTITUTE,
            action_type: isDraft ? DRAFT : UPDATE,
            status: isActive ? PROGRAM_STATUS.ACTIVE : "",
          },
          draft: isDraft,
        },
        currentStep: currentStep,
        programId: item.uid,
      });
      const { data } = response;

      if (data?.success && isLastStep) {
        if (isDraft) {
          handleCancel();
          refetch();
        } else {
          nextStep();
          refetch();
        }
      }
    } else {
      const response: any = await updateProgram({
        data: {
          program: {
            ...values,
            sub_type: isDepartment ? DEPARTMENT : INSTITUTE,
            //status: currentStep === 3 && !isDraft ? PROGRAM_STATUS.ACTIVE : "",
            status: isActive ? PROGRAM_STATUS.ACTIVE : currentStep === 3 && !isDraft ? PROGRAM_STATUS.ACTIVE : "",

            action_type: isDraft ? DRAFT : UPDATE,
          },
          draft: isDraft,
        },
        currentStep: currentStep,
        programId: item.uid,
      });

      const { data } = response;

      if (data?.success) {
        if (isDraft) {
          if (newOrChangedDocuments?.length > 0) {
            await uploadDocumentToDigitalOcean(data?.data?.attributes?.uid, newOrChangedDocuments);
          }
          handleCancel();
          refetch();
        } else {
          if (newOrChangedDocuments?.length > 0) {
            await uploadDocumentToDigitalOcean(data?.data?.attributes?.uid, newOrChangedDocuments);
          }
          if (isLastStep) {
            refetch();
            nextStep();
          } else {
            handleCancel();
          }
        }
      }
    }
  };

  //To handle the document upload to the digital ocean
  const uploadDocumentToDigitalOcean = async (programUid: string, filesArray: File[] = []) => {
    const documentsPathArray: IDocumentsPathArray[] = [];
    let results: boolean[];

    //const filesArrayToIterate = filesArray.length > 0 ? filesArray : formik.values.documents;
    const filesArrayToIterate = filesArray;

    try {
      const uploadPromises = filesArrayToIterate?.map(async (file: File) => {
        const filePath = `${s3ClientSingleton.bucketName}/${attributes?.org_uid}/${SCHEMA_NAMES.VISION_AND_MISSION}/${programUid}/${file.name}`;
        documentsPathArray.push({ documentName: file.name, documentPath: filePath });

        const result = await s3ClientSingleton.uploadFile(filePath, file);
        return result;
      });

      results = await Promise.all(uploadPromises);
      const allUploadsSuccessful = results.every((result) => result === true);

      if (allUploadsSuccessful) {
        uploadFileApiCall(documentsPathArray, programUid);
      }
    } catch (error) {
      console.error("One or more file uploads failed:", error);
    }
  };

  //To upoload the document to the digital ocean
  const uploadFileApiCall = async (documentsArray: IDocumentsPathArray[], programUid: string) => {
    try {
      const documentsRequestArray = documentsArray?.map((doc) => ({
        file_name: doc.documentName,
        url: doc.documentPath,
        resourceable_id: programUid,
        resourceable_type: PROGRAM_TYPE,
        org_uid: attributes?.org_uid,
      }));

      const saveDocUrlsToBackendRequestParams = {
        documents: documentsRequestArray,
      };

      const response = await uploadDocument(saveDocUrlsToBackendRequestParams);

      if (response?.data) {
        dispatch(setNotification({ type: SUCCESS, message: translator("documents.documentsUploadSuccess") }));
      }
    } catch (error) {
      console.error("Error while multiple files api call", error);
    }
  };

  const handleOnSubmit = async (values: any) => {
    if (isClose || isEditClose) {
      const response = await closeProgram({
        data: {
          program: {
            closure_year: values[CLOSURE_YEAR],
            sub_type: isDepartment ? DEPARTMENT : INSTITUTE,
          },
        },
        programId: item.uid,
      });

      const { data } = response;

      if (data?.success) {
        toggleModal();
      }
    } else if (isDelete) {
      const response = await deleteProgram(item.uid);

      const { data } = response;
      if (data?.success) {
        toggleModal();
        location.reload();
      }
    } else return;
  };
  const processedData = processProgramQualTitle(data?.data);

  //Refetch data only if modal opened
  useEffect(() => {
    if ((isEdit || isClose || isEditClose) && isModalOpen) {
      refetch();
    }
  }, [refetch, isModalOpen, isEdit, isClose, isEditClose]);

  //Update initialvalues of program
  useEffect(() => {
    const newInitialValues = updatedInitialValues(programData, processedData);
    form.setFieldsValue(newInitialValues);
  }, [programData, form, processedData]);

  return (
    <NewCustomActionPopoverComponent
      formName={formName()}
      actionListArray={programActionList(item, isDepartment)}
      form={form}
      isOpen={isOpen}
      togglePopoverOpen={togglePopoverOpen}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      selectedAction={selectedAction || ""}
      setSelectedAction={setSelectedAction}
      handleOnEditSubmit={handleOnEditSubmit}
      isCustomStepperModal={isEdit}
      steps={isDepartment ? steps : instituteSteps}
      customStepperTitle={
        isDepartment
          ? translator("settings.program.editDepartmentTitle")
          : translator("settings.program.editInstituteTitle")
      }
      status={item?.status}
      isDraftButton={isDraft}
      className={isDelete ? "rs-org-modal rs-org-modal-sm" : "rs-org-modal rs-org-modal-md"}
      initialValues={updatedInitialValues(programData, processedData)}
      isLoading={isLoading}
      confirmationTitle={translator("settings.program.confirmModal.title")}
      confirmationMsg={translator("settings.program.confirmModal.message")}
      uid={item.uid}
    >
      <AntdForm
        layout="vertical"
        initialValues={isDelete ? {} : updatedInitialValues(programData, processedData)}
        form={form}
        name={formName()}
        onFinish={handleOnSubmit}
      >
        {isDelete ? (
          <CustomConfirmDeleteModal value={item.name} />
        ) : !isLoading ? (
          <CloseProgram
            isDepartment={isDepartment}
            systemConstantsData={systemConstantsData?.data}
            departmentOptions={departmentsData?.data}
            eduLevelOptions={educationLevelAndCommencementYear?.data?.edu_level}
            commencementYearOptions={commencementYearData?.data?.academic_years_dropdown}
            yearOfImplementationOptions={yearOfImplementationData?.data?.academic_years_dropdown}
          />
        ) : (
          <CustomSpinner />
        )}
      </AntdForm>
    </NewCustomActionPopoverComponent>
  );
};

export default ActionPopoverContainer;
