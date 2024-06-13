import React, { createContext, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useFormik } from "formik";

import ErpCoordinatorModalComponent from "../components/ErpCoordinatorModalComponent";

import CustomActionPopoverComponent from "@/shared/CustomActionPopover";

import { s3ClientSingleton } from "@/shared/DigitalOceanDocsUtils/Containers/S3Client";
import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

import { useDeleteDocumentsMutation, useLazyListDocumentsQuery } from "@/shared/DigitalOceanDocsUtils/api";
import {
  useDeleteErpCoordinatorMutation,
  useLazyGetErpCoordinatorQuery,
  useUpdateErpCoordinatorMutation,
} from "../api";

import { getActionListArray } from "../utils";
import { validationSchema } from "../validtions";
import { SCHEMA_NAMES } from "@/shared/DigitalOceanDocsUtils/constants";
import { DELETE, EDIT } from "@/features/Settings/constants";
import { ERP_COORDINATOR_RESOURCEABLE_TYPE } from "../constants";
import { IFileElement } from "@/shared/DigitalOceanDocsUtils/Components/FilesList";

// Define the shape of the context state
interface IErpCoordinatoActionPopoverContext {
  confirmDelete: boolean;
  toggleConfirmDelete: () => void;
}

// Create the context with a default value
const defaultContextValue: IErpCoordinatoActionPopoverContext = {
  confirmDelete: false,
  toggleConfirmDelete: () => {},
};

export const erpCoordinatoActionPopoverContext = createContext<IErpCoordinatoActionPopoverContext>(defaultContextValue);

interface IErpCoordinatorActionPopoverContainer {
  rowData: IErpCoordinatorData;
}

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

  const {
    data: {
      attributes: { org_uid },
    },
  } = useAppSelector((state: RootState) => state.login);

  const [getErpCoordinatorTrigger, { isLoading: erpCoordinatorLoading }] = useLazyGetErpCoordinatorQuery();

  // -------------------------------------------------------------------------------------------------------------

  // Delete all documents for particular Erp Coordinator from backend

  const [deleteDocuments] = useDeleteDocumentsMutation();

  const deleteAllDocumentsFromDB = async (documents: IFileElement[]) => {
    try {
      const response = documents?.map(async (doc: IFileElement) => {
        const deleteApiCallResponse = await deleteDocuments(doc?.attributes?.uid);
        return deleteApiCallResponse;
      });

      console.log("All documents deleted successfully", response);
    } catch (error) {
      console.log("Error while deleting documents", error);
    }
  };

  const deleteAllDocumentsForErpCoordinatorFromDigitalOcean = async (erpCoordinatorUid: string) => {
    try {
      const filePath = `${s3ClientSingleton.bucketName}/${org_uid}/${SCHEMA_NAMES.ERP_COORDINATOR}/${erpCoordinatorUid}`;

      const deleteFromDigitalOceanResponse = await s3ClientSingleton.deleteFile(filePath);

      if (deleteFromDigitalOceanResponse && formik?.values?.documents) {
        deleteAllDocumentsFromDB(formik.values.documents);
      }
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

  // Edit and Delete Erp Coordinator API calls

  const [updateErpCoordinator] = useUpdateErpCoordinatorMutation();
  const [deleteErpCoordinator] = useDeleteErpCoordinatorMutation();

  const onErpCoordinatorModalSubmit = async () => {
    if (selectedAction === EDIT) {
      // Edit api call
      const erpCoordinatorData = {
        erp_coordinator: {
          from_date: formik.values.from,
          to_date: formik.values.to,
        },
      };

      const data = {
        erpCoordinatorData,
        uid: rowData?.attributes?.uid,
      };

      const response = await updateErpCoordinator(data);

      if (response?.data?.success) {
        setIsModalOpen(!isModalOpen);
        formik.resetForm();
        setSelectedAction("");
      }
    }
    if (selectedAction === DELETE) {
      // Delete api call
      const response = await deleteErpCoordinator(rowData?.attributes?.uid);

      if (response?.data?.success) {
        if (response?.data?.data?.attributes.number_of_documents)
          await deleteAllDocumentsForErpCoordinatorFromDigitalOcean(rowData?.attributes?.uid);

        setIsModalOpen(!isModalOpen);
        formik.resetForm();
        setSelectedAction("");
        toggleConfirmDelete();
      }
    }
  };

  const handleOnModalCancelClick = () => {
    setSelectedAction("");
    toggleConfirmDelete();
  };

  const formik = useFormik<IEditDeleteErpCoordinatorFormValues>({
    initialValues: {
      name: "",
      coordinatorType: "",
      from: null,
      documents: [],
      newDocuments: [],
      to: null,
      employeeUid: "",
      numberOfDocuments: 0,
    },
    validationSchema,
    onSubmit: onErpCoordinatorModalSubmit,
  });

  const onActionClick = async () => {
    if (rowData?.attributes) {
      const erpCoordinatorRecord = await getErpCoordinatorTrigger({ uid: rowData.attributes.uid });

      if (!erpCoordinatorLoading && erpCoordinatorRecord?.data?.success) {
        const {
          employee_name,
          employee_number,
          employee_uid,
          from_date,
          to_date,
          number_of_documents,
          academic_coordinator_type,
        } = erpCoordinatorRecord.data.data.attributes;

        formik.setValues({
          name: `${employee_name} (${employee_number})`,
          coordinatorType: academic_coordinator_type,
          from: from_date,
          // document: rowData.documents, // TODO: fix this
          to: to_date,
          employeeUid: employee_uid,
          numberOfDocuments: number_of_documents,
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
    <erpCoordinatoActionPopoverContext.Provider value={{ confirmDelete, toggleConfirmDelete }}>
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
        <ErpCoordinatorModalComponent
          formik={formik}
          erpCoordinatorType={currentPath}
          selectedAction={selectedAction}
        />
      </CustomActionPopoverComponent>
    </erpCoordinatoActionPopoverContext.Provider>
  );
};

export default ErpCoordinatorActionPopoverContainer;
