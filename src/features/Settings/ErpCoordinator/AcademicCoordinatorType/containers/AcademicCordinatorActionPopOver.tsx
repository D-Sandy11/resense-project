/* eslint-disable @typescript-eslint/no-explicit-any */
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

import { getActionListArray } from "@/features/Settings/ErpCoordinator/AcademicCoordinatorType/utils";
import { acdemicCordinatorInitialValues } from "@/features/Settings/ErpCoordinator/AcademicCoordinatorType/utils";
import { academicValidationSchema } from "@/features/Settings/ErpCoordinator/validations";

import { DELETE, EDIT } from "@/features/Settings/constants";
import { IActionPopoverAcademicCoordinator } from "@/features/Settings/ErpCoordinator/ErpCoordinator";
import {
  AccessRight,
  formatAccessRightsToApiData,
  transformAccessRightsData,
} from "@/shared/AccessRightsTable/FormatAccessRights";
import { useGetAccessRightsQuery, useUpdateAccessRightsMutation } from "@/shared/AccessRightsTable/api";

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

  const [updateAccessRights] = useUpdateAccessRightsMutation();

  useEffect(() => {
    if (isModalOpen) {
      refetch().then(() => setIsDataFetched(true)); // Set state when data is fetched
    }
    AcademicCordinatorModalBody;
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
          const accessRightsApiData = formatAccessRightsToApiData(
            accessRightsData,
            data?.data?.attributes.uid,
            "Position",
          );
          const updateResponse = await updateAccessRights(accessRightsApiData);

          if (updateResponse?.data?.success) {
            setIsModalOpen(!isModalOpen);
            formik.resetForm();
            setSelectedAction("");
            dispatch(erpCoordinatorsApi.util.invalidateTags(["academicCoordinatorsList"]));
          }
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

  const [formattedAccessRights, setFormattedAccessRights] = useState<any>();

  const { data: userTypesAccessRights } = useGetAccessRightsQuery(
    isModalOpen
      ? {
          resourceable_id: item.attributes.uid,
          resourceable_type: "Position",
        }
      : skipToken,
  );

  useEffect(() => {
    if (userTypesAccessRights?.data) {
      setFormattedAccessRights(transformAccessRightsData(userTypesAccessRights.data));
    }
  }, [userTypesAccessRights]);

  const [accessRightsData, setAccessRightsData] = useState<AccessRight[]>([]);

  const getAccessRightsData = (data: any) => {
    setAccessRightsData(data);
  };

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
        isPrimaryButtonDisabled={selectedAction !== DELETE && !(formik.isValid && formik.dirty)}
        handleOnModalCancelClick={handleOnModalCancelClick}
        className="full-screen-modal"
      >
        <AcademicCordinatorModalBody
          formik={formik}
          type={"edit"}
          accessRigthsData={formattedAccessRights}
          getAccessRightsData={getAccessRightsData}
          selectedAction={selectedAction}
          item={item}
        />
      </CustomActionPopoverComponent>
    </ErpCoordinatoActionPopoverContext.Provider>
  );
};

export default AcademicCordinatorActionPopOver;
