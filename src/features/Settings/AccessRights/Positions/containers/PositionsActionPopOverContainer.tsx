/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect } from "react";
import { useFormik } from "formik";

import PositionsModal from "@/features/Settings/AccessRights/Positions/containers/PositionsModal";

import { useAppDispatch } from "@/redux/reduxHooks";

import CustomActionPopoverComponent from "@/shared/CustomActionPopover";
import { positionsValidationSchema } from "@/features/Settings/AccessRights/Positions/validations";
import accessRightsPositionsApi, {
  useDeletePositionMutation,
  useGetPositionQuery,
  useUpdatePositionMutation,
} from "@/features/Settings/AccessRights/Positions/api";

import { getPositionsActionListArray, positionsInitialValues } from "@/features/Settings/AccessRights/Positions/utils";
import { EDIT, DELETE } from "@/features/Settings/constants";
import { IPositionsActionPopOverContainer } from "@/features/Settings/AccessRights/Positions/Positions";
import { skipToken } from "@reduxjs/toolkit/query";
import { useGetAccessRightsQuery, useUpdateAccessRightsMutation } from "@/shared/AccessRightsTable/api";
import {
  AccessRight,
  formatAccessRightsToApiData,
  transformAccessRightsData,
} from "@/shared/AccessRightsTable/FormatAccessRights";

const PositionsActionPopOverContainer: React.FC<IPositionsActionPopOverContainer> = ({ rowData }) => {
  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const [confirmDelete, setConfirmDelete] = useState(false);
  const toggleConfirmDelete = () => setConfirmDelete(!confirmDelete);

  const [selectedAction, setSelectedAction] = useState("");

  const { data: positionsData, refetch } = useGetPositionQuery(
    isModalOpen ? { uid: rowData?.attributes?.uid } : skipToken,
  );

  // -------------------------------------------------------------------------------------------------------------

  // Edit and Delete Position API calls

  const [updatePosition] = useUpdatePositionMutation();
  const [deletePosition] = useDeletePositionMutation();

  const [updateAccessRights] = useUpdateAccessRightsMutation();

  const dispatch = useAppDispatch();

  useEffect(() => {
    if (isModalOpen) {
      refetch();
    }
  }, [isModalOpen, refetch]);

  const onPositionModalSubmit = async () => {
    try {
      if (selectedAction === EDIT) {
        // Edit api call
        if (rowData?.attributes?.is_seeded) {
          const accessRightsApiData = formatAccessRightsToApiData(
            accessRightsData,
            rowData?.attributes?.uid,
            "Position",
          );
          const updateAccresponse = await updateAccessRights(accessRightsApiData);

          if (updateAccresponse?.data?.success) {
            setIsModalOpen(!isModalOpen);
            formik.resetForm();
            setSelectedAction("");
            dispatch(accessRightsPositionsApi.util.invalidateTags(["positionsList"]));
          }
        } else {
          const positionsData = {
            position: {
              name: formik.values.positionName,
              position_type: formik.values.positionType,
            },
          };

          const response = await updatePosition({
            uid: rowData?.attributes?.uid,
            data: positionsData,
          });

          if (response?.data?.success) {
            const accessRightsApiData = formatAccessRightsToApiData(
              accessRightsData,
              rowData?.attributes?.uid,
              "Position",
            );
            const updateAccresponse = await updateAccessRights(accessRightsApiData);

            if (updateAccresponse?.data?.success) {
              setIsModalOpen(!isModalOpen);
              formik.resetForm();
              setSelectedAction("");
              dispatch(accessRightsPositionsApi.util.invalidateTags(["positionsList"]));
            }
          }
        }
      }
      if (selectedAction === DELETE) {
        // Delete api call
        const response = await deletePosition(rowData?.attributes?.uid);

        if (response?.data?.success) {
          setIsModalOpen(!isModalOpen);
          formik.resetForm();
          setSelectedAction("");
          toggleConfirmDelete();
          dispatch(accessRightsPositionsApi.util.invalidateTags(["positionsList"]));
        }
      }
    } catch (error) {
      console.error("Error while uploading or deleting doc", error);
    }
  };

  const handleOnModalCancelClick = () => {
    setSelectedAction("");
    toggleConfirmDelete();
  };

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: positionsData
      ? {
          positionName: positionsData?.data?.attributes?.name,
          positionType: positionsData?.data?.attributes?.position_type,
        }
      : positionsInitialValues,
    validationSchema: positionsValidationSchema,
    onSubmit: onPositionModalSubmit,
  });

  // -------------------------------------------------------------------------------------

  // Access Rights

  const [accessRightsData, setAccessRightsData] = useState<AccessRight[]>([]);

  const getAccessRightsData = (data: any) => {
    setAccessRightsData(data);
  };

  const [formattedAccessRights, setFormattedAccessRights] = useState<any>();

  const { data: employeeAccessRights } = useGetAccessRightsQuery(
    isModalOpen && selectedAction === EDIT
      ? {
          resourceable_id: rowData?.attributes?.uid,
          resourceable_type: "Position",
        }
      : skipToken,
  );

  useEffect(() => {
    if (employeeAccessRights?.data) {
      setFormattedAccessRights(transformAccessRightsData(employeeAccessRights.data));
    }
  }, [employeeAccessRights]);

  return (
    <CustomActionPopoverComponent
      actionListArray={getPositionsActionListArray(rowData?.attributes?.is_seeded)}
      formik={formik}
      isOpen={isOpen}
      togglePopoverOpen={togglePopoverOpen}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      selectedAction={selectedAction}
      setSelectedAction={setSelectedAction}
      isPrimaryButtonDisabled={false}
      handleOnModalCancelClick={handleOnModalCancelClick}
      className={selectedAction !== DELETE ? "full-screen-modal" : "rs-org-modal rs-org-modal-sm"}
    >
      <PositionsModal
        formik={formik}
        selectedAction={selectedAction}
        getAccessRightsData={getAccessRightsData}
        positionData={positionsData?.data.attributes}
        accessRightsData={formattedAccessRights}
      />
    </CustomActionPopoverComponent>
  );
};

export default PositionsActionPopOverContainer;
