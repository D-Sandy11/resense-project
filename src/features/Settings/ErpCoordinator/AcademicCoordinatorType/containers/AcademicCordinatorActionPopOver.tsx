import React, { useEffect, useState } from "react";
import { useFormik } from "formik";

import AcademicCordinatorModalBody from "../components/AcademicCordinatorModalBody";

import { ErpCoordinatoActionPopoverContext } from "@/features/Settings/ErpCoordinator/ErpCoordinatoActionPopoverContext";
import CustomActionPopoverComponent from "@/shared/CustomActionPopover";
import { skipToken } from "@reduxjs/toolkit/query";
import { useAppDispatch } from "@/redux/reduxHooks";
import erpCoordinatorsApi, {
  useDeleteAcademicCordinatorTypeMutation,
  useShowAcademicCordinatorTypeQuery,
  useUpdateAcademicCordinatorTypeMutation,
} from "@/features/Settings/ErpCoordinator/api";

import translator from "@/i18n/translator";

import { getActionListArray } from "@/features/Settings/ErpCoordinator/AcademicCoordinatorType/utils";
import { acdemicCordinatorInitialValues } from "@/features/Settings/ErpCoordinator/AcademicCoordinatorType/utils";
import { academicValidationSchema } from "@/features/Settings/ErpCoordinator/validations";

import { DELETE, EDIT } from "@/features/Settings/constants";
import { IActionPopoverAcademicCoordinator } from "@/features/Settings/ErpCoordinator/ErpCoordinator";

const AcademicCordinatorActionPopOver: React.FC<IActionPopoverAcademicCoordinator> = ({ item }) => {
  const dispatch = useAppDispatch();

  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const [confirmDelete, setConfirmDelete] = useState(false);
  const toggleConfirmDelete = () => setConfirmDelete(!confirmDelete);

  const [selectedAction, setSelectedAction] = useState("");
  const [isDataFetched, setIsDataFetched] = useState(false);

  const actionListArray = getActionListArray();

  // Edit and Delete Erp Coordinator API calls

  const [UpdateAcademicCordinatorType] = useUpdateAcademicCordinatorTypeMutation();
  const [deleteAcademicCordinatorType] = useDeleteAcademicCordinatorTypeMutation();
  const { data: showCordinatorType, refetch } = useShowAcademicCordinatorTypeQuery(
    isModalOpen
      ? {
          uid: item.attributes.uid,
        }
      : skipToken,
  );

  useEffect(() => {
    if (isModalOpen) {
      refetch().then(() => setIsDataFetched(true)); // Set state when data is fetched
    }
  }, [isModalOpen, refetch]);

  useEffect(() => {
    if (isDataFetched && showCordinatorType) {
      formik.setValues({
        coordinatorType: showCordinatorType.data.attributes.name,
      });
    }
  }, [isDataFetched, showCordinatorType]);

  const onAcademicCoordinatorModalSubmit = async () => {
    try {
      if (selectedAction === EDIT) {
        // Edit api call

        const positionData = {
          position: {
            name: formik.values.coordinatorType,
          },
        };
        const response = await UpdateAcademicCordinatorType({
          uid: item.attributes.uid,
          data: positionData,
        });

        const { data } = response;

        if (data?.success) {
          setIsModalOpen(!isModalOpen);
          formik.resetForm();
          setSelectedAction("");
          dispatch(erpCoordinatorsApi.util.invalidateTags(["academicCoordinatorsList"]));
        }
      }
      if (selectedAction === DELETE) {
        // Delete api call
        const response = await deleteAcademicCordinatorType(item?.attributes?.uid);

        if (response?.data?.success) {
          setIsModalOpen(!isModalOpen);
          formik.resetForm();
          setSelectedAction("");
          toggleConfirmDelete();
          dispatch(erpCoordinatorsApi.util.invalidateTags(["academicCoordinatorsList"]));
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

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: acdemicCordinatorInitialValues,
    validationSchema: academicValidationSchema,
    onSubmit: onAcademicCoordinatorModalSubmit,
  });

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
        isPrimaryButtonDisabled={!(formik.isValid && formik.dirty)}
        handleOnModalCancelClick={handleOnModalCancelClick}
        className={selectedAction === EDIT ? "full-screen-modal" : "rs-org-modal rs-org-modal-sm"}
      >
        {selectedAction !== DELETE ? (
          <AcademicCordinatorModalBody formik={formik} type={"edit"} />
        ) : (
          <>{translator("deleteConfirmationModalMsg") + formik.values.coordinatorType} </>
        )}
      </CustomActionPopoverComponent>
    </ErpCoordinatoActionPopoverContext.Provider>
  );
};

export default AcademicCordinatorActionPopOver;
