/* eslint-disable @typescript-eslint/no-explicit-any */
// TODO: need many changes, only pushed for UI changes

import React from "react";
import { FormikProps } from "formik";

import ErpCoordinatorModalComponent from "../components/ErpCoordinatorModalComponent";

import { AntdUpload, UploadChangeParam, UploadFile } from "@/core/AntdWrappers";

import { setNotification } from "@/shared/Notification/slice";
import { useAppDispatch } from "@/redux/reduxHooks";
import { s3ClientSingleton } from "@/shared/DigitalOceanDocsUtils/Containers/S3Client";
import { useDeleteDocumentsMutation } from "@/shared/DigitalOceanDocsUtils/api";
import erpCoordinatorsApi, { useGetErpCoordinatorsAcademicListQuery } from "../api";

import translator from "@/i18n/translator";

import { SUCCESS } from "@/utils/constants/appConstants";
import { ADD } from "@/features/Settings/constants";
import { IEditDeleteErpCoordinatorFormValues } from "../ErpCoordinator";

interface IErpCoordinatorModal {
  formik: FormikProps<IEditDeleteErpCoordinatorFormValues>;
  erpCoordinatorType: string;
  erpCoordinatorsList: any;
  selectedAction?: string;
}

export interface UploadedFile {
  uid: string;
  name: string;
  status: string | undefined;
  originFileObj: File;
}

const ErpCoordinatorModal: React.FC<IErpCoordinatorModal> = ({
  formik,
  erpCoordinatorType,
  erpCoordinatorsList,
  selectedAction = ADD,
}) => {
  const dispatch = useAppDispatch();

  const { data: academicCordinatorType } = useGetErpCoordinatorsAcademicListQuery();

  // ------------------------------------------------------------------------------------------------------------------------

  // File selector function

  // maximum file size in MB
  const maxSizeMB = 5;
  const maxSizeBytes = maxSizeMB * 1024 * 1024;

  // const onFileChange = (info: UploadChangeParam<UploadFile<File>>) => {
  //   const fileList: UploadedFile[] = info.fileList
  //     // .filter((file) => {
  //     //   if (file.originFileObj && file.originFileObj.size > maxSizeBytes) {
  //     //     return false; // Exclude files that exceed the size limit
  //     //   }
  //     //   return true;
  //     // })
  //     .map((file) => {
  //       console.log(file.status);
  //       return {
  //         uid: file.uid,
  //         name: file.name,
  //         status: file.status ?? "done",
  //         originFileObj: file.originFileObj as File,
  //       };
  //     });

  //   const uploadedDocList: any = formik?.values.documents?.map((file) => file) || [];

  //   // Create a set of existing UIDs for quick lookup
  //   const existingUIDs = new Set(uploadedDocList.map((file: any) => file.uid));

  //   fileList.forEach((file) => {
  //     if (!existingUIDs.has(file.uid)) {
  //       uploadedDocList.push(file.originFileObj);
  //     }
  //   });

  //   // const { file } = info;

  //   // const newlyUploadedFile = {
  //   //   uid: file.uid,
  //   //   name: file.name,
  //   //   status: file.status ?? "done",
  //   //   originFileObj: file,
  //   // };

  //   // uploadedDocList?.push(newlyUploadedFile);

  //   formik.setFieldValue(
  //     "documents",
  //     // fileList.map((file) => file.originFileObj),
  //     uploadedDocList,
  //   );
  // };

  const onFileChange = (info: UploadChangeParam<UploadFile<File>>) => {
    const { file } = info;

    // Get the current document list from the form values
    let uploadedDocList = formik.values.documents || [];

    // Handle file removal
    if (file.status === "removed") {
      uploadedDocList = uploadedDocList.filter((existingFile: UploadedFile) => existingFile.uid !== file.uid);
    } else {
      // Handle file addition
      const existingFile = uploadedDocList.find((existingFile: UploadedFile) => existingFile.uid === file.uid);

      if (!existingFile) {
        uploadedDocList.push({
          uid: file.uid,
          name: file.name,
          status: file.status ?? "done",
          originFileObj: file.originFileObj as File,
        });
      }
    }

    // Update the form with the new document list
    formik.setFieldValue("documents", uploadedDocList);
  };

  const beforeUpload = (file: File) => {
    if (file.size > maxSizeBytes) {
      dispatch(
        setNotification({
          type: SUCCESS,
          message: `${file.name} ${translator("erpCoordinator.beforeUploadMsg")} ${maxSizeMB} MB.`,
        }),
      );
      return AntdUpload.LIST_IGNORE; // This will prevent the file from being added to the list
    }
    return false;
  };

  // ------------------------------------------------------------------------------------------------------------------------

  // Delete single Documents for Edit Erp coordinator

  const [deleteDocuments] = useDeleteDocumentsMutation();

  const deleteSingleDocumentFromDB = async (documentUid: string) => {
    const deleteApiCallResponse = await deleteDocuments(documentUid);

    // TODO: on doc delete in edit modal, list not rerendering
    if (deleteApiCallResponse?.data?.success) {
      dispatch(erpCoordinatorsApi.util.invalidateTags(["erpCoordinatorsList"]));

      // formik.values set doc in formik after delete
      formik.setFieldValue(
        "documents",
        formik?.values?.documents?.filter((doc: any) => doc?.attributes?.uid != documentUid),
      );

      dispatch(erpCoordinatorsApi.util.invalidateTags(["erpCoordinatorShow"]));
    }

    console.log("deleteApiCallResponse", deleteApiCallResponse);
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

  // const handleViewFileClick = (doc: { attributes: { url: string } }) => {
  const handleViewFileClick = (file: any) => {
    const filePath = file?.originFileObj ? file?.originFileObj?.attributes.url : file?.attributes.url;
    s3ClientSingleton.viewFile(filePath);
  };

  // const handleRemoveFile = (file: UploadedFile, fileList: UploadedFile[], actions: any) => {
  //   console.log(actions);
  //   if (selectedAction === ADD) {
  //     fileList.filter((f) => f.uid !== file.uid);
  //   } else if (selectedAction === EDIT) {
  //     // if(newly added) {
  //     // } else {
  //     //   from db
  //     // }
  //   }
  //   // Implement your custom remove logic here
  //   console.log("Remove file:", file);
  // };

  // ------------------------------------------------------------------------------------------------------------------------

  return (
    <ErpCoordinatorModalComponent
      formik={formik}
      erpCoordinatorType={erpCoordinatorType}
      selectedAction={selectedAction}
      onFileChange={onFileChange}
      beforeUpload={beforeUpload}
      handleViewFileClick={handleViewFileClick}
      academicCordinatorType={academicCordinatorType?.data}
      // handleRemoveFile={handleRemoveFile}
      handleDeleteFile={handleDeleteFile}
      erpCoordinatorsList={erpCoordinatorsList}
    />
  );
};

export default ErpCoordinatorModal;
