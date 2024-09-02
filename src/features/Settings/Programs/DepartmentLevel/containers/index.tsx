/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { createContext, useState } from "react";

import CustomTabs from "@/shared/CustomTab";

import { AntdButton, AntdFlex } from "@/core/AntdWrappers";
import Title from "antd/es/typography/Title";
import translator from "@/i18n/translator";
import { initialValues, steps, tabItems } from "../../utils";
import programApi, { useCreateProgramMutation, useFetchProgramListQuery, useUpdateProgramMutation } from "../../api";
import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import CustomStepperModal from "@/shared/CustomStepperModal";
import { s3ClientSingleton } from "@/shared/DigitalOceanDocsUtils/Containers/S3Client";
import { SCHEMA_NAMES } from "@/shared/DigitalOceanDocsUtils/constants";
import { FORM_KEYS, PROGRAM_TYPE } from "../../constants";
import { useUploadDocumentMutation } from "@/shared/DigitalOceanDocsUtils/api";
import { setNotification } from "@/shared/Notification/slice";
import { SUCCESS } from "@/utils/constants/appConstants";
import { IDocumentsPathArray } from "@/features/Settings/ErpCoordinator/containers/ErpCoordinatorListing";

export const APIContext = createContext<any>(null);

const DepartmentLevel: React.FC = () => {
  const dispatch = useAppDispatch();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [apiContextValue, setApiContextValue] = useState<any>(null); // Dynamic context value

  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  const organisationType = attributes?.organisation_type;

  // Query to fetch program list
  const { data: programList } = useFetchProgramListQuery({ filter: { sub_type: "department" } });

  // Create program  mutation
  const [createProgram] = useCreateProgramMutation();

  // Update program  mutation
  const [updateProgram] = useUpdateProgramMutation();

  //Upload document mutation
  const [uploadDocument] = useUploadDocumentMutation();

  //To handle on submit
  const handleOnSubmit = async (values: any, currentStep: any, isLastStep: any, nextStep: any, isDraft: boolean) => {
    const documentValues = values[FORM_KEYS.DOCUMENT];
    if (currentStep === 0 && apiContextValue === null) {
      const response: any = await createProgram({
        data: { program: values, draft: isDraft },

        currentStep: currentStep,
      });

      const { data } = response;

      if (data?.success) {
        if (isDraft) {
          if (documentValues && Object.keys(documentValues).length > 0) {
            await uploadSingleDocumentToDigitalOcean(data?.data?.attributes?.uid, documentValues);
          }
          toggleModal();
          setApiContextValue(null);
        } else {
          if (documentValues && Object.keys(documentValues).length > 0) {
            await uploadSingleDocumentToDigitalOcean(data?.data?.attributes?.uid, documentValues);
          }
          setApiContextValue({ uid: data?.data?.attributes?.uid });
          nextStep();
        }
      }
    } else {
      const response: any = await updateProgram({
        data: { program: values, draft: isDraft },
        currentStep: currentStep,
        programId: apiContextValue?.uid || "",
      });

      const { data } = response;

      if (data?.success && isLastStep) {
        if (isDraft) {
          toggleModal();
          setApiContextValue(null);
        } else {
          nextStep();
        }
      }
    }
  };

  //To handle on stepper cancel
  const handleonStepperCancel = () => {
    toggleModal();
    setApiContextValue(null);
  };

  //To handle the document upload to the digital ocean
  const uploadSingleDocumentToDigitalOcean = async (programUid: string, file: any) => {
    const documentsPathArray = [];
    const filePath = `${s3ClientSingleton.bucketName}/${attributes?.org_uid}/${SCHEMA_NAMES.PROGRAM}/${programUid}/${file.name}`;
    documentsPathArray.push({ documentName: file.name, documentPath: filePath });

    const response = await s3ClientSingleton.uploadFile(filePath, file);
    if (response) {
      uploadFileApiCall(documentsPathArray, programUid);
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
      <AntdFlex vertical gap={16} className="flex-1 ovf-y">
        <AntdFlex justify="space-between">
          <Title level={5} className="fw-bold">
            Department-level Programs
          </Title>

          <AntdButton type="primary" ghost onClick={toggleModal}>
            {translator("settings.program.button.createProgram")}
          </AntdButton>

          <CustomStepperModal
            className="full-screen-modal"
            title={"Create Department-Level Program"}
            isOpen={isModalOpen}
            footer={null}
            width={1000}
            formName={"createProgram"}
            closable={false}
            primaryButtonText={"Continue"}
            cancelText={"Cancel"}
            handleOnCancel={handleonStepperCancel}
            handleOnSubmit={handleOnSubmit}
            steps={steps}
            initialValues={initialValues}
          />
        </AntdFlex>

        <AntdFlex className="rs-page-content flex-1 ovf-y flex-column">
          <AntdFlex className="rs-card flex-column bg-light p-rel mh100 ovf-y">
            <CustomTabs items={tabItems(programList?.data, organisationType)} />
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>
    </APIContext.Provider>
  );
};

export default DepartmentLevel;
