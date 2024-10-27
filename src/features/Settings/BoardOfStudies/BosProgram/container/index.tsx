/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { createContext, useCallback, useState } from "react";

import { RootState } from "@/redux/store";
import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";
import { AntdButton, AntdFlex, AntdTypography } from "@/core/AntdWrappers";
import { s3ClientSingleton } from "@/shared/DigitalOceanDocsUtils/Containers/S3Client";
import CustomTabs from "@/shared/CustomTab";
import CustomStepperModal from "@/shared/CustomStepperModal";

import programApi, {
  useCreateProgramMutation,
  useFetchAllDepartmentsQuery,
  useFetchProgramListQuery,
  useUpdateProgramMutation,
} from "../api";
import { setNotification } from "@/shared/Notification/slice";
import { useUploadDocumentMutation } from "@/shared/DigitalOceanDocsUtils/api";
import { useFetchProgramStructureConstantsQuery } from "@/features/Settings/AcademicMasters/ProgramStructures/api";

import { SCHEMA_NAMES } from "@/shared/DigitalOceanDocsUtils/constants";
import { CREATE, DRAFT, FORM_KEYS, PROGRAM_STATUS, PROGRAM_TYPE, SAVEANDNEXT } from "../../constants";

import { SUCCESS } from "@/utils/constants/appConstants";
import { PROGRAM_TYPES } from "@/features/Settings/constants";
import { IDocumentsPathArray } from "@/features/Settings/ErpCoordinator/containers/ErpCoordinatorListing";
import { initialValues as defaultInitialValues, steps, tabItems } from "../../utils";
import translator from "@/i18n/translator";
import { useLocation } from "react-router-dom";

interface IAPIContextType {
  uid: string;
}

export const APIContext = createContext<IAPIContextType | null>(null);

const DepartmentLevel: React.FC = () => {
  const location = useLocation();
  const isBOSProgram = location.pathname.includes("BOSProgram") || undefined;
  const dispatch = useAppDispatch();

  const [isModalOpen, setIsModalOpen] = useState(false);
  //const toggleModal = () => setIsModalOpen(!isModalOpen);

  const toggleModal = useCallback(() => {
    if (!isModalOpen) {
      setApiContextValue(null);
      setInitialValues(defaultInitialValues);
    }
    setIsModalOpen(!isModalOpen);
  }, [isModalOpen]);

  // Dynamic context value
  const [apiContextValue, setApiContextValue] = useState<IAPIContextType | null>(null);

  //Fetch login details from the reducer
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  const organisationType = attributes?.organisation_type;

  // Query to fetch program list
  const { data: programList, isLoading } = useFetchProgramListQuery({ all_bos_programs: true });

  // Query to fetch system constants
  const { data: systemConstantsData } = useFetchProgramStructureConstantsQuery({
    value: [PROGRAM_TYPES],
  });
  const programTypesList = systemConstantsData?.data?.program_types;

  //Query to fetch departments listing
  const { data: departmentsData } = useFetchAllDepartmentsQuery({});
  const departmentsList = departmentsData?.data?.formatted_departments;

  // Create program  mutation
  const [createProgram] = useCreateProgramMutation();

  // Update program  mutation
  const [updateProgram] = useUpdateProgramMutation();

  //Upload document mutation
  const [uploadDocument] = useUploadDocumentMutation();

  const [initialValues, setInitialValues] = useState<any>(defaultInitialValues);

  const updateValuesWithCommencementYear = (currentValues: any, commencementYear: string) => {
    return {
      ...currentValues,
      [FORM_KEYS.COMMENCEMENT_YEAR]: commencementYear,
      [FORM_KEYS.PROGRAM_AFFILIATION]: Array.isArray(initialValues?.[FORM_KEYS.PROGRAM_AFFILIATION])
        ? initialValues[FORM_KEYS.PROGRAM_AFFILIATION].map((affiliation: any) => ({
            ...affiliation,
            applicable_from: commencementYear,
          }))
        : [],
      [FORM_KEYS.PROGRAM_INTAKE]: Array.isArray(initialValues?.[FORM_KEYS.PROGRAM_INTAKE])
        ? initialValues[FORM_KEYS.PROGRAM_INTAKE].map((intake: any) => ({
            ...intake,
            applicable_from: commencementYear,
          }))
        : [],
    };
  };

  //To handle on program submit
  const handleOnSubmit = async (
    values: { [key: string]: any },
    currentStep: number,
    isLastStep: boolean,
    nextStep: () => void,
    isDraft: boolean,
    handleCancel: () => void,
  ) => {
    const documentValues = values[FORM_KEYS.DOCUMENT];
    //Make POST call If currentStep === 0 && apiContextValue === null else make PUT call
    if (currentStep === 0 && apiContextValue === null) {
      const response: any = await createProgram({
        data: {
          program: {
            ...values, // Spread the `values` object to include all dynamic form inputs
            is_bos_program: true,
            blunode_program_code: values.blunode_program_code === "" ? null : values.blunode_program_code, // Set to null if empty string
            action_type: isDraft == true ? DRAFT : SAVEANDNEXT,
          },
          draft: isDraft,
        },
        currentStep: currentStep,
      });

      const { data } = response;

      //Handling after Successful API call
      if (data?.success) {
        const uid = response.data.data.attributes.uid;
        setApiContextValue({ uid: uid });
        const commencementYear = values[FORM_KEYS.COMMENCEMENT_YEAR];
        const updatedValues = updateValuesWithCommencementYear(values, commencementYear);

        setInitialValues(updatedValues);

        if (isDraft) {
          if (documentValues && Object.keys(documentValues).length > 0) {
            await uploadDocumentToDigitalOcean(data?.data?.attributes?.uid, documentValues);
          }
          handleCancel();
          setApiContextValue(null);
          setInitialValues(null);
        } else {
          if (documentValues && Object.keys(documentValues).length > 0) {
            await uploadDocumentToDigitalOcean(data?.data?.attributes?.uid, documentValues);
          }
          nextStep();
        }
      }
    } else if (currentStep === 2) {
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

      const payLoad = {
        multiple_exit: values.multiple_exit,
        program_qual_title: mergedArray,
        action_type: isDraft == true ? DRAFT : SAVEANDNEXT,
        ...(isBOSProgram
          ? {
              status: currentStep === 2 && !isDraft ? PROGRAM_STATUS.ACTIVE : "",
            }
          : {}),
      };

      const response: any = await updateProgram({
        data: { program: payLoad, draft: isDraft },
        currentStep: currentStep,
        programId: apiContextValue?.uid || "",
      });

      const { data } = response;
      if (data?.success) {
        if (isDraft) {
          setApiContextValue(null);
          setInitialValues(null);
          handleCancel();
        } else if (isLastStep) {
          nextStep();
        }
      }

      if (data?.success && isBOSProgram) {
        setApiContextValue(null);
        handleCancel();
      }
    } else {
      const updatedValues = {
        ...values,
        term_display_pref: values.term_display_pref === "" ? null : values.term_display_pref,
      };

      const response: any = await updateProgram({
        data: {
          program: {
            ...updatedValues,
            status: currentStep === 3 && !isDraft ? PROGRAM_STATUS.ACTIVE : "",
            action_type: currentStep === 3 && !isDraft ? CREATE : currentStep === 3 && isDraft ? DRAFT : SAVEANDNEXT, //UPDATE,
          },
          draft: isDraft,
        },
        currentStep: currentStep,
        programId: apiContextValue?.uid || "",
      });

      const { data } = response;
      if (data?.success) {
        if (isLastStep) {
          if (isDraft) {
            setApiContextValue(null);
            setInitialValues(null);
            handleCancel();
          } else {
            nextStep();
          }
        } else {
          setApiContextValue(null);
          setInitialValues(null);
          handleCancel();
        }
      }
    }
  };

  //To handle on stepper cancel
  // const handleonStepperCancel = () => {
  //   toggleModal();
  //   setApiContextValue(null);
  //   setInitialValues(null);
  // };

  const handleonStepperCancel = useCallback(() => {
    setApiContextValue(null);
    setInitialValues(defaultInitialValues);
    setIsModalOpen(false);
  }, []);

  //To handle the document upload to the digital ocean
  const uploadDocumentToDigitalOcean = async (programUid: string, filesArray: File[] = []) => {
    const documentsPathArray: IDocumentsPathArray[] = [];
    let results: boolean[];

    //const filesArrayToIterate = filesArray.length > 0 ? filesArray : formik.values.documents;
    const filesArrayToIterate = filesArray;

    try {
      const uploadPromises = filesArrayToIterate?.map(async (file: File) => {
        const filePath = `${s3ClientSingleton.bucketName}/${attributes?.org_uid}/${SCHEMA_NAMES.PROGRAM}/${programUid}/${file.name}`;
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
        dispatch(programApi.util.invalidateTags(["programList"]));
        dispatch(setNotification({ type: SUCCESS, message: translator("documents.documentsUploadSuccess") }));
      }

      console.log("Upload files to backend api response", response);
    } catch (error) {
      // TODO: add console.error everywhere
      console.log("Error while multiple files api call", error);
    }
  };

  return (
    //Added context provider if uid is necessary in all steps of the form
    <APIContext.Provider value={apiContextValue}>
      <AntdFlex vertical gap="middle" className="flex-1 ovf-y p-1">
        <AntdFlex justify="space-between" gap="middle" align="center">
          <AntdTypography.Title level={5} className="fw-bold">
            {translator("settings.program.bosProgramTitle")}
          </AntdTypography.Title>

          <AntdButton type="primary" onClick={toggleModal}>
            {isBOSProgram ? translator("Create BOS Program") : translator("settings.program.button.createProgram")}
          </AntdButton>

          <CustomStepperModal
            className="full-screen-modal"
            title={translator("settings.program.createBosProgramTitle")}
            isOpen={isModalOpen}
            width={1000}
            formName={"createProgram"}
            closable={false}
            primaryButtonText={translator("settings.program.button.saveAndnext")}
            cancelText={translator("settings.program.button.cancel")}
            handleOnCancel={handleonStepperCancel}
            handleOnSubmit={handleOnSubmit}
            steps={steps}
            initialValues={initialValues}
            confirmationTitle={translator("settings.program.confirmModal.title")}
            confirmationMsg={translator("settings.program.confirmModal.message")}
          />
        </AntdFlex>

        <AntdFlex className="rs-page-content flex-1 ovf-y flex-column">
          <AntdFlex className="flex-1 ovf-y">
            <AntdFlex className="flex-column p-rel flex-1 ovf-y" gap={12}>
              {/* <AntdFlex className="rs-card flex-column bg-light p-rel mh100 ovf-y"> */}
              <AntdFlex vertical gap="large" className="p-1 flex-1 ovf-y">
                <CustomTabs
                  items={tabItems(
                    programList?.data,
                    isLoading,
                    organisationType,
                    departmentsList,
                    programTypesList,
                    true,
                  )}
                />
              </AntdFlex>
            </AntdFlex>
          </AntdFlex>
        </AntdFlex>
        {/* </AntdFlex> */}
      </AntdFlex>
    </APIContext.Provider>
  );
};

export default DepartmentLevel;
