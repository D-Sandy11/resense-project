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
  useFetchEducationalUnitOptionsQuery,
  useFetchProgramListQuery,
  useUpdateProgramMutation,
} from "../../api";
import { setNotification } from "@/shared/Notification/slice";
import { useUploadDocumentMutation } from "@/shared/DigitalOceanDocsUtils/api";
import { useFetchProgramStructureConstantsQuery } from "@/features/Settings/AcademicMasters/ProgramStructures/api";

import { SCHEMA_NAMES } from "@/shared/DigitalOceanDocsUtils/constants";
import {
  CREATE,
  DEPARTMENT,
  DRAFT,
  FORM_KEYS,
  PROGRAM_STATUS,
  PROGRAM_TYPE,
  SAVEANDNEXT,
  DATA_KEYS,
} from "../../constants";
import { SUCCESS } from "@/utils/constants/appConstants";
import { PROGRAM_TYPES, UNIVERSITY } from "@/features/Settings/constants";
import { IDocumentsPathArray } from "@/features/Settings/ErpCoordinator/containers/ErpCoordinatorListing";
import { initialValues as defaultInitialValues, steps, tabItems } from "../../utils";
import translator from "@/i18n/translator";
import { FormInstance } from "antd";

interface IAPIContextType {
  uid: string;
}

// eslint-disable-next-line react-refresh/only-export-components
export const APIContext = createContext<IAPIContextType | null>(null);

const DepartmentLevel: React.FC = () => {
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
  const { data: programList, isLoading } = useFetchProgramListQuery({
    filter: { sub_type: DEPARTMENT, is_bos_program: false },
  });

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

  // API call to load educational unit
  const { data: educationalUnits } = useFetchEducationalUnitOptionsQuery({ type: "f" });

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

  // Function to create the payload using FORM_KEYS
  // const createPayload = (form: FormInstance) => {
  //   const program: Record<string, any> = {};

  //   // Loop through FORM_KEYS and set them directly at the root of the payload
  //   Object.values(DATA_KEYS).forEach((key) => {
  //     const fieldValue = form.getFieldValue(key);
  //     program[key] = fieldValue !== undefined ? fieldValue : null;
  //   });

  //   return program; // Return the payload with flattened structure
  // };

  const createPayload = (form: FormInstance) => {
    const program: Record<string, any> = {};

    // List of specific fields you want to retrieve
    const specificFields = ["honors", "double_minor"];

    // Loop through FORM_KEYS and set them directly at the root of the payload
    Object.values(DATA_KEYS).forEach((key) => {
      if (!specificFields.includes(key)) {
        const fieldValue = form.getFieldValue(key);
        program[key] = fieldValue !== undefined ? fieldValue : null;
      }
    });

    // Additional logic for handling specific fields like MULTIPLE_EXIT, AE_PATTERN, HONORS, DOUBLE_MINOR, YEARS_DATA
    const mergedArray: any[] = [];

    // Handle the merging logic for arrays in specific fields
    const values = form.getFieldsValue(specificFields); // Get only the specific fields

    console.log("values in specified fields", values);

    // Handle merging logic for arrays in these fields
    Object.keys(values).forEach((key) => {
      if (Array.isArray(values[key])) {
        const yearRadioKey = `yearRadio${key}`;
        if (key >= "1" && key <= "6" && values[yearRadioKey] === "b_no") {
          return; // Skip merging this array if yearRadio value is 'b_no'
        }
        mergedArray.push(...values[key]);
      }
    });

    const updatedMergedArray =
      organisationType === UNIVERSITY
        ? mergedArray.map(({ uid, program_uid, ...rest }) => {
            //TODO :- for removing eslint error
            console.log("program_uid", program_uid), console.log("uid", uid);
            return {
              ...rest,
            };
          })
        : mergedArray;

    // Add specific fields to the payload
    program.multiple_exit = values.multiple_exit;
    program.program_qual_title = updatedMergedArray;
    // program.action_type = isDraft ? DRAFT : SAVEANDNEXT;

    return program; // Return the payload with flattened structure
  };

  //To handle on program submit
  const handleOnSubmit = async (
    values: { [key: string]: any },
    currentStep: number,
    isLastStep: boolean,
    nextStep: () => void,
    isDraft: boolean,
    handleCancel: () => void,
    form: FormInstance,
  ) => {
    const payload = createPayload(form);

    const documentValues = values[FORM_KEYS.DOCUMENT];
    const mapToBos = values[FORM_KEYS.IS_MAP_TO_BOS_PROGRAM];

    //Make POST call If currentStep === 0 && apiContextValue === null else make PUT call
    if (currentStep === 0 && apiContextValue === null) {
      const response: any = await createProgram({
        data: {
          program: {
            ...(isDraft && mapToBos ? payload : values),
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
          setInitialValues(null);
          handleCancel();
          setApiContextValue(null);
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

      const updatedMergedArray =
        organisationType === UNIVERSITY
          ? mergedArray.map(({ uid, ...item }) => {
              //TODO :- For removing eslint error and futute reference
              console.log(uid);
              return {
                ...item,
                program_uid: apiContextValue?.uid,
              };
            })
          : mergedArray;

      const payLoad = {
        multiple_exit: values.multiple_exit,
        program_qual_title: updatedMergedArray,
        action_type: isDraft == true ? DRAFT : SAVEANDNEXT,
      };

      const response: any = await updateProgram({
        data: { program: payLoad, draft: isDraft },
        currentStep: currentStep,
        programId: apiContextValue?.uid || "",
      });

      const { data } = response;
      if (data?.success) {
        if (isDraft) {
          setInitialValues(null);
          handleCancel();
          setApiContextValue(null);
        } else if (isLastStep) {
          nextStep();
        }
      }
    } else {
      const updatedValues = {
        ...(isDraft && mapToBos && currentStep === 1 ? payload : values),
        term_display_pref: values.term_display_pref === "" ? null : values.term_display_pref,
        action_type: currentStep === 3 && !isDraft ? CREATE : currentStep === 3 && isDraft ? DRAFT : SAVEANDNEXT, //UPDATE,
      };

      const response: any = await updateProgram({
        data: {
          program: {
            ...updatedValues,
            status: currentStep === 3 && !isDraft ? PROGRAM_STATUS.ACTIVE : "",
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
            setInitialValues(null);
            handleCancel();
            setApiContextValue(null);
          } else {
            nextStep();
          }
        } else {
          setInitialValues(null);
          handleCancel();
          setApiContextValue(null);
        }
      }
    }
  };

  //To handle on stepper cancel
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
    } catch (error) {
      // TODO: add console.error everywhere
      console.log("Error while multiple files api call", error);
    }
  };

  return (
    //Added context provider if uid is necessary in all steps of the form
    <APIContext.Provider value={apiContextValue}>
      <AntdFlex vertical gap="middle" className="p-1">
        <AntdFlex justify="space-between" gap="middle" align="center">
          <AntdTypography.Title level={5} className="fw-bold">
            {translator("settings.program.departmentTitle")}
          </AntdTypography.Title>

          <AntdButton type="primary" onClick={toggleModal}>
            {translator("settings.program.button.createProgram")}
          </AntdButton>

          <CustomStepperModal
            className="full-screen-modal"
            title={translator("settings.program.createDepartmentTitle")}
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
                    educationalUnits?.data?.educational_unit_list,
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
