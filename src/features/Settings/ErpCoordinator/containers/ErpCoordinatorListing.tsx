/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { createContext, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useFormik } from "formik";

import ErpCoordinatorsListingComponent from "../components/ErpCoordinatorsListingComponent";

import { UploadFile } from "@/core/AntdWrappers";

import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import { s3ClientSingleton } from "@/shared/DigitalOceanDocsUtils/Containers/S3Client";

import {
  useDeleteDocumentsMutation,
  useLazyListDocumentsQuery,
  useUploadDocumentMutation,
} from "@/shared/DigitalOceanDocsUtils/api";
import erpCoordinatorsApi, { useAddErpCoordinatorMutation } from "../api";
import { setNotification } from "@/shared/Notification/slice";
import translator from "@/i18n/translator";

import { addErpCoordinatorInitialValues, erpCoordinatorTypesForGetListApi } from "../utils";
import { validationSchema } from "../validations";

import { ERP_COORDINATOR_RESOURCEABLE_TYPE } from "../constants";
import { SCHEMA_NAMES } from "@/shared/DigitalOceanDocsUtils/constants";
import { IFileElement } from "@/shared/DigitalOceanDocsUtils/Components/FilesList";
import { SUCCESS } from "@/utils/constants/appConstants";

// TODO: move interfaces to types file
export interface IAddErpCoordinatorFormValues {
  name: string | undefined;
  from: string | null;
  documents: File[] | null;
  to: string | null;
}

export interface IDocumentsPathArray {
  documentName: string;
  documentPath: string;
}

// TODO: move this context to context's file
interface IFileListContext {
  filesListArray: IFileElement[];
  handleDocumentsClick: (erpCoordinatorUid: string) => void;
  handleDownloadFile: (filePath: string) => void;
  handleUploadFile: (info: UploadFile<File>, erpCoordinatorUid: string) => void;
  handleDeleteFile: (filePath: string, documentUid: string) => void;
}

const defaultContextValue: IFileListContext = {
  filesListArray: [],
  handleDocumentsClick: () => {},
  handleDownloadFile: () => {},
  handleUploadFile: () => {},
  handleDeleteFile: () => {},
};

// eslint-disable-next-line react-refresh/only-export-components
export const FileListContext = createContext(defaultContextValue);

const ErpCoordinatorsListing: React.FC = () => {
  // TODO: need to test status active at top and deactivated at bottom will come from backend

  const [addErpCoordinator] = useAddErpCoordinatorMutation();

  const {
    data: {
      attributes: { org_uid },
    },
  } = useAppSelector((state: RootState) => state.login);

  const dispatch = useAppDispatch();

  const location = useLocation();
  const currentPath: string = location.pathname.split("/").pop() ?? "";

  const currentErpCoordinatorType =
    erpCoordinatorTypesForGetListApi.find((type) => type.label === currentPath)?.value || "academic_coordinator";

  // ---------------------------------------------------------------------------------------------------------------

  // Erp coordinators listing api

  // const { refetch: refetchErpCoordinatorsListApi } = useGetErpCoordinatorsListQuery({
  //   erp_coordinator_type: currentErpCoordinatorType || "",
  //   org_uid,
  // });

  // ---------------------------------------------------------------------------------------------------------------

  //  Savig uploaded files data backend

  const [uploadDocument] = useUploadDocumentMutation();

  const uploadFileApiCall = async (documentsArray: IDocumentsPathArray[], erpCoordinatorUid: string) => {
    try {
      const documentsRequestArray = documentsArray?.map((doc) => ({
        file_name: doc.documentName,
        url: doc.documentPath,
        resourceable_id: erpCoordinatorUid,
        resourceable_type: ERP_COORDINATOR_RESOURCEABLE_TYPE,
        org_uid,
      }));

      const saveDocUrlsToBackendRequestParams = {
        documents: documentsRequestArray,
      };

      const response = await uploadDocument(saveDocUrlsToBackendRequestParams);

      // TODO:erp_coordinator_type
      // const allUploadsSuccessful = response?.data?.data.every((response) => result === true);

      // if (allUploadsSuccessful) {
      // refetchErpCoordinatorsListApi();
      if (response?.data) {
        dispatch(erpCoordinatorsApi.util.invalidateTags(["erpCoordinatorsList"]));
        // }
        dispatch(setNotification({ type: SUCCESS, message: translator("documents.documentsUploadSuccess") }));
      }

      console.log("Upload files to backend api response", response);
    } catch (error) {
      // TODO: add console.error everywhere
      console.log("Error while multiple files api call", error);
    }
  };

  // ---------------------------------------------------------------------------------------------------------------

  // Upload multiple files to Digital ocean

  const uploadDocumentToDigitalOcean = async (erpCoordinatorUid: string, filesArray: File[] = []) => {
    const documentsPathArray: IDocumentsPathArray[] = [];
    let results;

    // Dinesh previous: const filesArrayToItterate = filesArray ? filesArray : formik.values.documents;
    const filesArrayToItterate = filesArray.length ? filesArray : formik.values.documents || [];
    // documents = filesArray.length ? filesArray : formik.values.documents;
    // const filesArrayToItterate = documents;
    // fixes;
    try {
      // Dinesh: added if block
      if (filesArrayToItterate.length > 0) {
        const uploadPromises = filesArrayToItterate?.map(async (file: File) => {
          const filePath = `${s3ClientSingleton.bucketName}/${org_uid}/${SCHEMA_NAMES.ERP_COORDINATOR}/${erpCoordinatorUid}/${file.name}`;
          documentsPathArray.push({ documentName: file.name, documentPath: filePath });

          await s3ClientSingleton.uploadFile(filePath, file);
        });
        results = await Promise.all(uploadPromises);
        console.log("All files uploaded to digital ocean successfully:", results);

        // TODO: add check for successful digital ocean file upload
        // Check if all uploads were successful
        // const allUploadsSuccessful = results.every((result) => result === true);

        // if (allUploadsSuccessful) {

        // const filePath = `${s3ClientSingleton.bucketName}/${org_uid}/${SCHEMA_NAMES.ERP_COORDINATOR}/${erpCoordinatorUid}/${file.name}`;
        // documentsPathArray.push({ documentName: file.name, documentPath: filePath });

        // const response = await s3ClientSingleton.uploadFile(filePath, file);
        // if (response) {
        uploadFileApiCall(documentsPathArray, erpCoordinatorUid);
        // }
        // }
      }
    } catch (error) {
      console.error("One or more file uploads failed:", error);
    }
  };

  const uploadSingleDocumentToDigitalOcean = async (erpCoordinatorUid: string, file: any) => {
    const documentsPathArray = [];
    const filePath = `${s3ClientSingleton.bucketName}/${org_uid}/${SCHEMA_NAMES.ERP_COORDINATOR}/${erpCoordinatorUid}/${file.name}`;
    documentsPathArray.push({ documentName: file.name, documentPath: filePath });

    const response = await s3ClientSingleton.uploadFile(filePath, file);
    if (response) {
      uploadFileApiCall(documentsPathArray, erpCoordinatorUid);
    }
  };

  // ----------------------------------------------------------------------------------------------------------------

  // Add erp coordinator modal

  const [isAddErpCoordinatorModalOpen, setIsAddErpCoordinatorModalOpen] = useState(false);

  const toggleIsAddErpCoordinatorModalOpen = () => setIsAddErpCoordinatorModalOpen(!isAddErpCoordinatorModalOpen);

  const handleOnCancel = () => {
    formik.resetForm();
    formik.setFieldValue("documents", []);
    toggleIsAddErpCoordinatorModalOpen();
  };

  const handleAddCoordinator = () => {
    toggleIsAddErpCoordinatorModalOpen();
  };

  // ---------------------------------------------------------------------------------------------------------------

  // Create ERP Coordinator
  const createErpCoordinatorClick = async () => {
    const erpCoordinatorData = {
      erp_coordinator: {
        org_uid: org_uid as string,
        employee_uid: formik.values.name || "",
        erp_coordinator_type: currentErpCoordinatorType || "",
        from_date: formik.values.from,
        to_date: formik.values.to,
        ...(currentErpCoordinatorType === "academic_coordinator" && {
          position_uid: formik.values.coordinatorType || "",
        }),
      },
    };

    const response = await addErpCoordinator(erpCoordinatorData);

    if (response?.data?.success) {
      if (formik.values.documents) {
        await uploadDocumentToDigitalOcean(response?.data?.data?.attributes?.uid);
      }
      toggleIsAddErpCoordinatorModalOpen();
      formik.resetForm();
    }
  };

  // const formik = useFormik<IAddErpCoordinatorFormValues>({
  const formik = useFormik<any>({
    initialValues: addErpCoordinatorInitialValues,
    validationSchema: validationSchema(currentErpCoordinatorType === "academic_coordinator"),
    onSubmit: createErpCoordinatorClick,
    validateOnMount: false,
    validateOnBlur: false,
    validateOnChange: false,
  });

  // ---------------------------------------------------------------------------------------------------------------

  // Documents List

  const [filesListArray, setFilesListArray] = useState<IFileElement[]>([]);

  const [trigger, { data }] = useLazyListDocumentsQuery();

  useEffect(() => {
    if (data) {
      const docList = data.data;
      setFilesListArray(docList);
    }
  }, [data?.data?.length]);

  const handleDocumentsClick = async (erpCoordinatorUid: string) => {
    const response = await trigger({
      org_uid,
      resourceable_type: ERP_COORDINATOR_RESOURCEABLE_TYPE,
      resourceable_id: erpCoordinatorUid,
    });
    if (response?.data?.success) {
      setFilesListArray(response?.data?.data);
    }
  };

  // ---------------------------------------------------------------------------------------------------------------

  // Upload Documents

  // interface UploadedFile {
  //   uid: string;
  //   name: string;
  //   status: string | undefined;
  //   originFileObj: File;
  // }

  // TODO: write common function of this funtion

  // let documents = [];
  // File selector function

  // maximum file size in MB
  // const maxSizeMB = 5;
  // const maxSizeBytes = maxSizeMB * 1024 * 1024;

  // const onFileChange = (info: UploadChangeParam<UploadFile<File>>) => {
  //   const fileList: UploadedFile[] = info.fileList
  //     .filter((file) => {
  //       if (file.originFileObj && file.originFileObj.size > maxSizeBytes && file.status === "uploading") {
  //         return false; // Exclude files that exceed the size limit
  //       }
  //       return true;
  //     })
  //     .map((file) => {
  //       return {
  //         uid: file.uid,
  //         name: file.name,
  //         status: file.status ?? "done",
  //         originFileObj: file.originFileObj as File,
  //       };
  //     });

  //   formik.setFieldValue(
  //     "documents",
  //     fileList.map((file) => file.originFileObj),
  //   );

  //   documents = fileList.map((file) => file.originFileObj);

  //   return fileList.map((file) => file.originFileObj);
  // };

  // const handleUploadFile = (info: UploadChangeParam<UploadFile<File>>, erpCoordinatorUid: string) => {
  const handleUploadFile = (file: UploadFile<File>, erpCoordinatorUid: string) => {
    // const filesArray = onFileChange(info);

    const fileObj = {
      uid: file.uid,
      name: file.name,
      status: file.status ?? "done",
      originFileObj: (file.originFileObj || file) as File,
    };
    uploadSingleDocumentToDigitalOcean(erpCoordinatorUid, fileObj);
  };

  // ---------------------------------------------------------------------------------------------------------------

  // Download Documents

  const handleDownloadFile = async (filePath: string) => {
    try {
      await s3ClientSingleton.downloadFile(filePath);
    } catch (error) {
      console.log("File download fail");
    }
  };

  // ---------------------------------------------------------------------------------------------------------------

  // Delete Documents

  const [deleteDocuments] = useDeleteDocumentsMutation();

  const deleteSingleDocumentFromDB = async (documentUid: string) => {
    try {
      const deleteApiCallResponse = await deleteDocuments(documentUid);
      if (deleteApiCallResponse) {
        dispatch(erpCoordinatorsApi.util.invalidateTags(["erpCoordinatorsList"]));
      }
    } catch (error) {
      console.log("Document delete failed", error);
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

  // ---------------------------------------------------------------------------------------------------------------

  return (
    <FileListContext.Provider
      value={{
        filesListArray,
        handleDocumentsClick,
        handleDownloadFile,
        handleUploadFile,
        handleDeleteFile,
      }}
    >
      <ErpCoordinatorsListingComponent
        formik={formik}
        currentErpCoordinatorType={currentErpCoordinatorType ?? ""}
        isAddErpCoordinatorModalOpen={isAddErpCoordinatorModalOpen}
        handleOnCancel={handleOnCancel}
        handleAddCoordinator={handleAddCoordinator}
        currentPath={currentPath}
      />
    </FileListContext.Provider>
  );
};

export default ErpCoordinatorsListing;
