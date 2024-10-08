/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useFormik } from "formik";

import ErpCoordinatorModal from "@/features/Settings/ErpCoordinator/containers/ErpCoordinatorModal";

import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

import { ErpCoordinatoActionPopoverContext } from "@/features/Settings/ErpCoordinator/ErpCoordinatoActionPopoverContext";
import CustomActionPopoverComponent from "@/shared/CustomActionPopover";
import { s3ClientSingleton } from "@/shared/DigitalOceanDocsUtils/Containers/S3Client";
import { SCHEMA_NAMES } from "@/shared/DigitalOceanDocsUtils/constants";
import { useLazyListDocumentsQuery, useUploadDocumentMutation } from "@/shared/DigitalOceanDocsUtils/api";
import erpCoordinatorsApi, {
  useDeleteErpCoordinatorMutation,
  useGetErpCoordinatorsListQuery,
  useLazyGetErpCoordinatorQuery,
  useUpdateErpCoordinatorMutation,
} from "@/features/Settings/ErpCoordinator/api";
import { setNotification } from "@/shared/Notification/slice";
import translator from "@/i18n/translator";

import {
  editDeleteErpCoordinatorInitialValues,
  erpCoordinatorTypesForGetListApi,
  getActionListArray,
} from "@/features/Settings/ErpCoordinator/utils";

import { DELETE, EDIT } from "@/features/Settings/constants";
import { ERP_COORDINATOR_RESOURCEABLE_TYPE } from "@/features/Settings/ErpCoordinator/constants";
import {
  IEditDeleteErpCoordinatorFormValues,
  IErpCoordinatorActionPopoverContainer,
} from "@/features/Settings/ErpCoordinator/ErpCoordinator";
import { IDocumentsPathArray } from "@/features/Settings/ErpCoordinator/containers/ErpCoordinatorListing";
import { validationSchema } from "@/features/Settings/ErpCoordinator/validations";
import { SUCCESS } from "@/utils/constants/appConstants";
import { skipToken } from "@reduxjs/toolkit/query";

const ErpCoordinatorActionPopoverContainer: React.FC<IErpCoordinatorActionPopoverContainer> = ({ rowData }) => {
  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const [confirmDelete, setConfirmDelete] = useState(false);
  const toggleConfirmDelete = () => setConfirmDelete(!confirmDelete);

  const [selectedAction, setSelectedAction] = useState("");

  const location = useLocation();
  const currentPath: string = location.pathname.split("/").pop() ?? "";
  const actionListArray = getActionListArray(currentPath);

  const dispatch = useAppDispatch();

  const {
    data: {
      attributes: { org_uid },
    },
  } = useAppSelector((state: RootState) => state.login);

  const currentErpCoordinatorType = erpCoordinatorTypesForGetListApi.find((type) => type.label === currentPath)?.value;

  const [getErpCoordinatorTrigger, { isLoading: erpCoordinatorLoading }] = useLazyGetErpCoordinatorQuery();

  const { data: erpCoordinatorsList } = useGetErpCoordinatorsListQuery(
    currentErpCoordinatorType && org_uid
      ? {
          erp_coordinator_type: currentErpCoordinatorType,
          org_uid,
        }
      : skipToken,
  );

  // -------------------------------------------------------------------------------------------------------------

  // Delete all documents for particular Erp Coordinator from backend

  // const [deleteDocuments] = useDeleteDocumentsMutation();

  // const deleteAllDocumentsFromDB = async (documents: IFileElement[]) => {
  //   try {
  //     const response = documents?.map(async (doc: IFileElement) => {
  //       const deleteApiCallResponse = await deleteDocuments(doc?.attributes?.uid);
  //       return deleteApiCallResponse;
  //     });

  //     console.log("All documents deleted successfully", response);
  //   } catch (error) {
  //     console.log("Error while deleting documents", error);
  //   }
  // };

  const deleteAllDocumentsForErpCoordinatorFromDigitalOcean = async (erpCoordinatorUid: string) => {
    try {
      const filePath = `${s3ClientSingleton.bucketName}/${org_uid}/${SCHEMA_NAMES.ERP_COORDINATOR}/${erpCoordinatorUid}`;

      const deleteFromDigitalOceanResponse = await s3ClientSingleton.deleteFile(filePath);

      // if (deleteFromDigitalOceanResponse && formik?.values?.documents) {
      //   deleteAllDocumentsFromDB(formik.values.documents);
      // }
      console.log("All files related to this ERP coordinator deleted successfully", deleteFromDigitalOceanResponse);
    } catch (error) {
      console.log("Documents delete failed", error);
    }
  };

  // -------------------------------------------------------------------------------------------------------------

  // Get list of documents for particular Erp Coordinator from backend

  const [documentsListTrigger] = useLazyListDocumentsQuery();

  const getDocumentsList = async (erpCoordinatorUid: string) => {
    const response = await documentsListTrigger({
      org_uid,
      resourceable_type: ERP_COORDINATOR_RESOURCEABLE_TYPE,
      resourceable_id: erpCoordinatorUid,
    });

    if (response?.data?.success) {
      formik.setFieldValue("documents", response?.data?.data);
    }
  };

  // -------------------------------------------------------------------------------------------------------------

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
      // refetchErpCoordinatorsListApi();
      if (response?.data) {
        dispatch(erpCoordinatorsApi.util.invalidateTags(["erpCoordinatorsList"]));
        // }
        dispatch(setNotification({ type: SUCCESS, message: translator("documents.documentsUploadSuccess") }));
      }

      console.log("Upload files to backend api response", response);
    } catch (error) {
      console.log("Error while multiple files api call", error);
    }
  };

  const uploadDocumentToDigitalOcean = async (erpCoordinatorUid: string, filesArray: File[] = []) => {
    const documentsPathArray: IDocumentsPathArray[] = [];
    let results;

    const filesArrayToItterate = filesArray.length ? filesArray : formik.values.documents || [];
    // documents = filesArray.length ? filesArray : formik.values.documents;
    // const filesArrayToItterate = documents;
    try {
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

  // const uploadSingleDocumentToDigitalOcean = async (erpCoordinatorUid: string, file: any) => {
  //   const documentsPathArray = [];
  //   const filePath = `${s3ClientSingleton.bucketName}/${org_uid}/${SCHEMA_NAMES.ERP_COORDINATOR}/${erpCoordinatorUid}/${file.name}`;
  //   documentsPathArray.push({ documentName: file.name, documentPath: filePath });

  //   const response = await s3ClientSingleton.uploadFile(filePath, file);
  //   if (response) {
  //     uploadFileApiCall(documentsPathArray, erpCoordinatorUid);
  //   }
  // };

  // TODO: move to constants file

  // maximum file size in MB
  const maxSizeMB = 5;
  const maxSizeBytes = maxSizeMB * 1024 * 1024;

  const handleOnEditDocuments = (erpCoordinatorUid: string, filesList: any) => {
    const newlyUploadedFiles = filesList?.filter((file: any) => !file.attributes);

    if (newlyUploadedFiles) {
      const fileList: any = newlyUploadedFiles
        .filter((file: any) => {
          if (file.originFileObj && file.originFileObj.size > maxSizeBytes && file.status === "uploading") {
            return false; // Exclude files that exceed the size limit
          }
          return true;
        })
        .map((file: any) => {
          return {
            uid: file.uid,
            name: file.name,
            status: file.status ?? "done",
            originFileObj: file.originFileObj as File,
          };
        });

      uploadDocumentToDigitalOcean(erpCoordinatorUid, fileList);
    }
  };

  // -------------------------------------------------------------------------------------------------------------

  // Edit and Delete Erp Coordinator API calls

  const [updateErpCoordinator] = useUpdateErpCoordinatorMutation();
  const [deleteErpCoordinator] = useDeleteErpCoordinatorMutation();

  const onErpCoordinatorModalSubmit = async () => {
    try {
      if (selectedAction === EDIT) {
        // Edit api call
        const erpCoordinatorData = {
          erp_coordinator: {
            from_date: formik.values.from,
            to_date: formik.values.to,
            erp_coordinator_type: currentErpCoordinatorType,
          },
        };

        const data = {
          erpCoordinatorData,
          uid: rowData?.attributes?.uid,
        };

        const response = await updateErpCoordinator(data);

        if (response?.data?.success) {
          handleOnEditDocuments(response?.data?.data?.attributes?.uid, formik?.values?.documents);

          setIsModalOpen(!isModalOpen);
          formik.resetForm();
          setSelectedAction("");
        }
      }
      if (selectedAction === DELETE) {
        // Delete api call
        // const response = await deleteErpCoordinator(rowData?.attributes?.uid, currentErpCoordinatorType);

        const response = await deleteErpCoordinator({
          uid: rowData?.attributes?.uid,
          erp_coordinator_type: currentErpCoordinatorType,
        });

        console.log("response", response);
        // TODO: delete all doc of this erp coordinator

        if (response?.data?.success) {
          deleteAllDocumentsForErpCoordinatorFromDigitalOcean(response?.data?.data?.attributes?.uid ?? "");
          setIsModalOpen(!isModalOpen);
          formik.resetForm();
          setSelectedAction("");
          toggleConfirmDelete();
        }
      }
    } catch (error) {
      console.log("Error while uploading or deleting doc", error);
    }
  };

  const handleOnModalCancelClick = () => {
    setSelectedAction("");
    toggleConfirmDelete();
  };

  const formik = useFormik<IEditDeleteErpCoordinatorFormValues>({
    initialValues: editDeleteErpCoordinatorInitialValues,
    validationSchema: validationSchema(currentErpCoordinatorType === "academic_coordinator"),
    onSubmit: onErpCoordinatorModalSubmit,
    validateOnMount: false,
    validateOnBlur: false,
    validateOnChange: false,
  });

  const onActionClick = async () => {
    if (rowData?.attributes) {
      const erpCoordinatorRecord = await getErpCoordinatorTrigger({
        uid: rowData.attributes.uid,
        erp_coordinator_type: currentErpCoordinatorType,
      });

      if (!erpCoordinatorLoading && erpCoordinatorRecord?.data?.success) {
        const {
          employee_name,
          employee_number,
          employee_uid,
          from_date,
          to_date,
          number_of_documents,
          position_name,
          employee_joining_date,
        } = erpCoordinatorRecord.data.data.attributes;

        formik.setValues({
          name: `${employee_name} (${employee_number})`,
          coordinatorType: position_name,
          from: from_date,
          // document: rowData.documents, // TODO: fix this
          to: to_date,
          employeeUid: employee_uid,
          numberOfDocuments: number_of_documents,
          joiningDate: employee_joining_date,
        });

        const { number_of_documents: numberOfDocInListApiRes } = erpCoordinatorRecord.data.data.attributes;

        if (numberOfDocInListApiRes) {
          getDocumentsList(erpCoordinatorRecord?.data?.data?.attributes?.uid);
        }
      }
    }
  };

  useEffect(() => {
    if (selectedAction) {
      onActionClick();
    }
  }, [selectedAction]);

  return (
    <ErpCoordinatoActionPopoverContext.Provider value={{ confirmDelete, toggleConfirmDelete }}>
      <CustomActionPopoverComponent
        actionListArray={actionListArray}
        formik={formik}
        isOpen={isOpen}
        togglePopoverOpen={togglePopoverOpen}
        isModalOpen={isModalOpen}
        toggleModal={toggleModal}
        selectedAction={selectedAction}
        setSelectedAction={setSelectedAction}
        isPrimaryButtonDisabled={selectedAction === DELETE && !confirmDelete}
        handleOnModalCancelClick={handleOnModalCancelClick}
        className="rs-org-modal rs-org-modal-md"
      >
        <ErpCoordinatorModal
          formik={formik}
          erpCoordinatorType={currentPath}
          erpCoordinatorsList={erpCoordinatorsList}
          selectedAction={selectedAction}
        />
      </CustomActionPopoverComponent>
    </ErpCoordinatoActionPopoverContext.Provider>
  );
};

export default ErpCoordinatorActionPopoverContainer;
