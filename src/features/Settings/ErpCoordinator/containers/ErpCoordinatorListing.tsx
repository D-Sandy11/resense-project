import React, { createContext, useState } from "react";
import { useLocation } from "react-router-dom";
import { useFormik } from "formik";

import ErpCoordinatorsListingComponent from "../components/ErpCoordinatorsListingComponent";

import { UploadChangeParam, UploadFile } from "@/core/AntdWrappers";

import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import { s3ClientSingleton } from "@/shared/DigitalOceanDocsUtils/Containers/S3Client";

import {
  useDeleteDocumentsMutation,
  useLazyListDocumentsQuery,
  useUploadDocumentMutation,
} from "@/shared/DigitalOceanDocsUtils/api";
import { useAddErpCoordinatorMutation, useGetErpCoordinatorsListQuery } from "../api";

import { validationSchema } from "../validtions";
import { ERP_COORDINATOR_RESOURCEABLE_TYPE } from "../constants";
import { SCHEMA_NAMES } from "@/shared/DigitalOceanDocsUtils/constants";
import { addErpCoordinatorInitialValues, erpCoordinatorTypesForGetListApi } from "../utils";
import { IFileElement } from "@/shared/DigitalOceanDocsUtils/Components/FilesList";

export interface IAddErpCoordinatorFormValues {
  name: string | undefined;
  from: string | null;
  documents: File[] | null;
  to: string | null;
}

interface IFileListContext {
  filesListArray: IFileElement[];
  handleDocumentsClick: (erpCoordinatorUid: string) => void;
  handleDownloadFile: (filePath: string) => void;
  handleUploadFile: (info: UploadChangeParam<UploadFile<File>>, erpCoordinatorUid: string) => void;
  handleDeleteFile: (filePath: string, documentUid: string) => void;
}

const defaultContextValue: IFileListContext = {
  filesListArray: [],
  handleDocumentsClick: () => {},
  handleDownloadFile: () => {},
  handleUploadFile: () => {},
  handleDeleteFile: () => {},
};

export const FileListContext = createContext(defaultContextValue);

const ErpCoordinatorsListing: React.FC = () => {
  // TODO: need to test status active at top and deactivated at bottom will come from backend

  const [addErpCoordinator] = useAddErpCoordinatorMutation();

  const {
    data: {
      attributes: { org_uid },
    },
  } = useAppSelector((state: RootState) => state.login);

  const location = useLocation();
  const currentPath: string = location.pathname.split("/").pop() ?? "";

  const currentErpCoordinatorType = erpCoordinatorTypesForGetListApi.find((type) => type.label === currentPath)?.value;

  // ---------------------------------------------------------------------------------------------------------------

  // Erp coordinators listing api

  const { refetch: refetchErpCoordinatorsListApi } = useGetErpCoordinatorsListQuery({
    erp_coordinator_type: currentErpCoordinatorType || "",
    org_uid,
  });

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

      // TODO:
      // const allUploadsSuccessful = response?.data?.data.every((response) => result === true);

      // if (allUploadsSuccessful) {
      refetchErpCoordinatorsListApi();
      // }

      console.log("Upload files to backend api response", response);
    } catch (error) {
      console.log("Error while multiple files api call", error);
    }
  };

  // ---------------------------------------------------------------------------------------------------------------

  // Upload multiple files to Digital ocean

  interface IDocumentsPathArray {
    documentName: string;
    documentPath: string;
  }

  const uploadDocumentToDigitalOcean = async (erpCoordinatorUid: string, filesArray: File[] = []) => {
    const documentsPathArray: IDocumentsPathArray[] = [];
    let results;

    const filesArrayToItterate = filesArray ? filesArray : formik.values.documents;

    try {
      const uploadPromises = filesArrayToItterate?.map(async (file: File) => {
        const filePath = `${s3ClientSingleton.bucketName}/${org_uid}/${SCHEMA_NAMES.ERP_COORDINATOR}/${erpCoordinatorUid}/${file.name}`;
        documentsPathArray.push({ documentName: file.name, documentPath: filePath });

        await s3ClientSingleton.uploadFile(filePath, file);
      });
      results = await Promise.all(uploadPromises);
      console.log("All files uploaded to digital ocean successfully:", results);

      // TODO: add check for successful digital ocean file upload
      // Check if all uploads were successful
      const allUploadsSuccessful = results.every((result) => result === true);

      if (allUploadsSuccessful) {
        uploadFileApiCall(documentsPathArray, erpCoordinatorUid);
      }
    } catch (error) {
      console.error("One or more file uploads failed:", error);
    }
  };

  // ----------------------------------------------------------------------------------------------------------------

  // Add erp coordinator modal

  const [isAddErpCoordinatorModalOpen, setIsAddErpCoordinatorModalOpen] = useState(false);

  const toggleIsAddErpCoordinatorModalOpen = () => setIsAddErpCoordinatorModalOpen(!isAddErpCoordinatorModalOpen);

  const handleOnCancel = () => {
    formik.resetForm();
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
      },
    };

    const response = await addErpCoordinator(erpCoordinatorData);

    if (response?.data?.success) {
      await uploadDocumentToDigitalOcean(response?.data?.data?.attributes?.uid);

      toggleIsAddErpCoordinatorModalOpen();
      formik.resetForm();
    }
  };

  const formik = useFormik<IAddErpCoordinatorFormValues>({
    initialValues: addErpCoordinatorInitialValues,
    validationSchema,
    onSubmit: createErpCoordinatorClick,
  });

  // ---------------------------------------------------------------------------------------------------------------

  // Documents List

  const [filesListArray, setFilesListArray] = useState<IFileElement[]>([]);

  const [trigger] = useLazyListDocumentsQuery();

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

  interface UploadedFile {
    uid: string;
    name: string;
    status: string | undefined;
    originFileObj: File;
  }

  // TODO: write common function of this funtion (use useContext)

  // File selector function

  // maximum file size in MB
  const maxSizeMB = 5;
  const maxSizeBytes = maxSizeMB * 1024 * 1024;

  const onFileChange = (info: UploadChangeParam<UploadFile<File>>) => {
    const fileList: UploadedFile[] = info.fileList
      .filter((file) => {
        if (file.originFileObj && file.originFileObj.size > maxSizeBytes) {
          return false; // Exclude files that exceed the size limit
        }
        return true;
      })
      .map((file) => ({
        uid: file.uid,
        name: file.name,
        status: file.status ?? "done",
        originFileObj: file.originFileObj as File,
      }));

    formik.setFieldValue(
      "documents",
      fileList.map((file) => file.originFileObj),
    );

    return fileList.map((file) => file.originFileObj);
  };

  const handleUploadFile = (info: UploadChangeParam<UploadFile<File>>, erpCoordinatorUid: string) => {
    const filesArray = onFileChange(info);
    uploadDocumentToDigitalOcean(erpCoordinatorUid, filesArray);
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
      console.log("Document deleted succssfully", deleteApiCallResponse);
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
      value={{ filesListArray, handleDocumentsClick, handleDownloadFile, handleUploadFile, handleDeleteFile }}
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
