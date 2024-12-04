import React, { useEffect, useState } from "react";
import EmployeeDisplayInformationComponent from "../component";
import { s3ClientSingleton } from "@/shared/DigitalOceanDocsUtils/Containers/S3Client";
import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";
import {
  useDeleteDocumentsMutation,
  useListDocumentsQuery,
  useUploadDocumentMutation,
} from "@/shared/DigitalOceanDocsUtils/api";

import { AntdForm } from "@/core/AntdWrappers";
import { IDocumentsPathArray } from "@/features/Settings/ErpCoordinator/containers/ErpCoordinatorListing";

import { AntdUpload, UploadChangeParam, UploadFile } from "@/core/AntdWrappers";
import { EMPLOYEE_TYPE } from "../../constants";
import { RootState } from "@/redux/store";
import { SCHEMA_NAMES } from "@/shared/DigitalOceanDocsUtils/constants";
import { setNotification } from "@/shared/Notification/slice";
import translator from "@/i18n/translator";
import employeeBasicDetailsApi from "../../EmployeeDetails/api";

import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import { ERROR, SUCCESS } from "@/utils/constants/appConstants";
import { useParams } from "react-router-dom";

const { EMPLOYEE_BASIC_DETAILS } = API_TAG_TYPES;

const EmployeeDisplayInformationContainer: React.FC = () => {
  const dispatch = useAppDispatch();
  const [form] = AntdForm.useForm();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [profilePhotoUrl, setProfilePhotoUrl] = useState<string | undefined>(undefined);

  //Upload document mutation
  const [uploadDocument] = useUploadDocumentMutation();
  const [deleteDocuments] = useDeleteDocumentsMutation();

  // toggle modal functionality
  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const handleOnCancel = () => {
    toggleModalOpen();
    form.resetFields();
    form.resetFields(["document"]);
  };

  //Fetch login details from the reducer
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  const hii = sessionStorage.getItem("client_token");
  console.log("hii", hii);

  const { data } = useAppSelector((state: RootState) => state.login);
  console.log("data", data);
  // console.log("data   ", data: { attributes });

  // Employee uid fetch
  const { uid: employeeParamsUid } = useParams<{ uid: string }>();

  // Get 1st image data...
  const { data: imageList } = useListDocumentsQuery({
    org_uid: attributes?.org_uid,
    resourceable_type: EMPLOYEE_TYPE,
    resourceable_id: employeeParamsUid || "",
  });

  //To handle the document upload to the digital ocean
  const uploadDocumentToDigitalOcean = async (employeeUid: string, file: File) => {
    const documentsPathArray: IDocumentsPathArray[] = [];

    try {
      // Delete existing profile photo first
      await deleteExistingProfilePhoto();

      const filePath = `${s3ClientSingleton.bucketName}/${attributes?.org_uid}/${SCHEMA_NAMES.EMPLOYEE}/${employeeUid}/${file.name}`;
      documentsPathArray.push({ documentName: file.name, documentPath: filePath });

      const result = await s3ClientSingleton.uploadFile(filePath, file);

      if (result) {
        uploadFileApiCall(documentsPathArray, employeeUid);
      }
    } catch (error) {
      console.error("File upload failed:", error);
      dispatch(setNotification({ type: ERROR, message: translator("documents.uploadFailed") }));
    }
  };

  // Function to delete existing profile photo
  const deleteExistingProfilePhoto = async () => {
    try {
      const existingImageData = imageList?.data?.[0]?.attributes;

      if (existingImageData) {
        const result = await deleteDocuments(existingImageData.uid);

        // Also delete from Digital Ocean
        if (result) {
          await s3ClientSingleton.deleteFile(existingImageData.url);
        }
      }
    } catch (error) {
      console.error("Error deleting existing profile photo:", error);
    }
  };

  //To upoload the document to the digital ocean
  const uploadFileApiCall = async (documentsArray: IDocumentsPathArray[], employeeUid: string) => {
    try {
      const documentsRequestArray = documentsArray?.map((doc) => ({
        file_name: doc.documentName,
        url: doc.documentPath,
        resourceable_id: employeeUid,
        resourceable_type: EMPLOYEE_TYPE,
        org_uid: attributes?.org_uid,
      }));

      const saveDocUrlsToBackendRequestParams = {
        documents: documentsRequestArray,
      };

      const response = await uploadDocument(saveDocUrlsToBackendRequestParams);

      if (response?.data) {
        dispatch(employeeBasicDetailsApi.util.invalidateTags([EMPLOYEE_BASIC_DETAILS]));
        dispatch(setNotification({ type: SUCCESS, message: translator("documents.documentsUploadSuccess") }));
      }
    } catch (error) {
      // TODO: add console.error everywhere
      console.log("Error while multiple files api call", error);
    }
  };

  const onFileChange = (info: UploadChangeParam<UploadFile<File>>) => {
    const { file } = info;

    // Update the single image field in the form
    if (file.status === "done") {
      form.setFieldsValue({ document: file.originFileObj });
    } else if (file.status === "removed") {
      form.setFieldsValue({ document: null });
    }
  };

  const beforeUpload = (file: File) => {
    const maxSizeMB = 5;
    const maxSizeBytes = maxSizeMB * 1024 * 1024;

    if (file.size > maxSizeBytes) {
      alert(`${file.name} exceeds the maximum size of ${maxSizeMB} MB.`);
      return AntdUpload.LIST_IGNORE;
    }
    return false; // Prevent auto-upload
  };

  const handleFormSubmit = async () => {
    try {
      // Retrieve the file from the form
      const { document } = form.getFieldsValue();
      if (!document) {
        dispatch(setNotification({ type: "error", message: translator("documents.noFileSelected") }));
        return;
      }

      // Upload the file to Digital Ocean
      await uploadDocumentToDigitalOcean(employeeParamsUid || "", document[0]);

      // Reset form fields and close modal
      form.resetFields();
      toggleModalOpen();
    } catch (error) {
      console.error("Error in form submission:", error);
      dispatch(setNotification({ type: ERROR, message: translator("documents.uploadFailed") }));
    }
  };

  // Fetch pre-signed URL when image list changes
  useEffect(() => {
    const fetchPresignedUrl = async () => {
      try {
        const existingImageData = imageList?.data?.[0]?.attributes;

        if (existingImageData?.url) {
          const presignedUrl = await s3ClientSingleton.generateSecureDocumentUrl(existingImageData.url);
          setProfilePhotoUrl(presignedUrl);
        }
      } catch (error) {
        console.error("Error fetching pre-signed URL", error);
      }
    };

    fetchPresignedUrl();
  }, [imageList]);

  return (
    <EmployeeDisplayInformationComponent
      form={form}
      handleOnCancel={handleOnCancel}
      toggleModalOpen={toggleModalOpen}
      isModalOpen={isModalOpen}
      beforeUpload={beforeUpload}
      onFileChange={onFileChange}
      handleFormSubmit={handleFormSubmit}
      profilePhotoUrl={profilePhotoUrl}
    />
  );
};

export default EmployeeDisplayInformationContainer;
