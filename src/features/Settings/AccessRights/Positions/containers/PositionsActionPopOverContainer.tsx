import React, { useState } from "react";
import PositionsModalComponent from "../components/PositionsModalComponent";
import CustomActionPopoverComponent from "@/shared/CustomActionPopover";
import { getPositionsActionListArray, positionsInitialValues } from "../utils";
import { EDIT, DELETE } from "@/features/Settings/constants";
import { useFormik } from "formik";
import { useDeletePositionMutation, useUpdatePositionMutation } from "../api";
import { positionsValidationSchema } from "../validations";
import PositionsModal from "./PositionsModal";

const PositionsActionPopOverContainer: React.FC = ({ rowData }) => {
  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const [confirmDelete, setConfirmDelete] = useState(false);
  const toggleConfirmDelete = () => setConfirmDelete(!confirmDelete);

  const [selectedAction, setSelectedAction] = useState("");

  // -------------------------------------------------------------------------------------------------------------

  // Edit and Delete Erp Coordinator API calls

  const [updatePosition] = useUpdatePositionMutation();
  const [deletePosition] = useDeletePositionMutation();

  const onErpCoordinatorModalSubmit = async () => {
    try {
      if (selectedAction === EDIT) {
        // Edit api call
        const positionsData = {
          position: {
            name: formik.values.positionName,
            position_type: formik.values.positionType,
          },
        };

        const data = {
          positionsData,
          uid: rowData?.attributes?.uid,
        };

        const response = await updatePosition(data);

        if (response?.data?.success) {
          //access rights banvayche

          setIsModalOpen(!isModalOpen);
          formik.resetForm();
          setSelectedAction("");
        }
      }
      if (selectedAction === DELETE) {
        // Delete api call
        const response = await deletePosition(rowData?.attributes?.uid);

        // TODO: delete all doc of this erp coordinator

        if (response?.data?.success) {
          //access rights delete karayche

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
  const formik = useFormik<any>({
    initialValues: positionsInitialValues,
    validationSchema: positionsValidationSchema,
    onSubmit: onErpCoordinatorModalSubmit,
  });

  const getAccessRightsData = (data) => {
    console.log("access rights data -------------------", data);
  };

  console.log("selected action", selectedAction);

  return (
    <CustomActionPopoverComponent
      actionListArray={getPositionsActionListArray()}
      formik={formik}
      isOpen={isOpen}
      togglePopoverOpen={togglePopoverOpen}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      selectedAction={selectedAction}
      setSelectedAction={setSelectedAction}
      isPrimaryButtonDisabled={selectedAction === DELETE && !confirmDelete}
      handleOnModalCancelClick={handleOnModalCancelClick}
      className={selectedAction !== DELETE ? "full-screen-modal" : "rs-org-modal rs-org-modal-sm"}
    >
      <PositionsModal formik={formik} selectedAction={selectedAction} getAccessRightsData={getAccessRightsData} />
    </CustomActionPopoverComponent>
  );
};

export default PositionsActionPopOverContainer;
