import React, { useEffect, useState } from "react";
import { skipToken } from "@reduxjs/toolkit/query";
import { useFormik } from "formik";

import AdminModalBody from "@/features/Settings/Admins/components/AdminModalBody";
import CustomActionPopoverComponent from "@/shared/CustomActionPopover";

import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import {
  addAdminInitialValues,
  getSpecificDataForApiCall,
  handleActionList,
  updateAdmiValues,
  validationSchema,
} from "@/features/Settings/Admins/utils";
import { IAdminColumn, IFormValues, IUpdateAdminResponse } from "@/features/Settings/Admins/admins";
import { useFetchAdminQuery, useUpdateAdminMutation } from "@/features/Settings/Admins/api";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";
import {
  ACTIVATE as ACTIVATE_USER,
  CANCEL_INVITATION,
  DEACTIVATE as DEACTIVATE_USER,
  RESEND_INVITATION,
} from "@/features/Settings/constants";

interface IActionPopoverContainer {
  item: IAdminColumn;
  activeAdminCount: number;
}

const ActionPopoverContainer: React.FC<IActionPopoverContainer> = ({ item, activeAdminCount }) => {
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  //Check if the listing item is current user
  const isCurrentUser = attributes?.uid === item?.uid;

  // Maintaining list of actions to show in popover
  const [actionList, setActionList] = useState<IAction[]>([]);
  // Maintaining the selected action name
  const [selectedAction, setSelectedAction] = useState<string | null>(null);

  // Update admin mutation
  const [updateAdminMutation] = useUpdateAdminMutation();

  //Query to fetch selected admin data
  const { data: adminData, refetch } = useFetchAdminQuery(
    selectedAction !== CANCEL_INVITATION
      ? {
          uid: item.uid,
        }
      : skipToken,
  );

  //Detructure the values from whole data
  const adminInitialValues = adminData?.data?.attributes?.admin?.data?.attributes;

  // //Action Popover state and toggler function
  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  // //Edit Modal state and toggler function
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  //To check weather to diable button on these modals
  const disableButtonCondition =
    selectedAction === ACTIVATE_USER || selectedAction === DEACTIVATE_USER || selectedAction === RESEND_INVITATION;
  const inCancelInvitation = selectedAction === CANCEL_INVITATION;

  // Formik hook
  const formik = useFormik({
    enableReinitialize: true,
    initialValues: adminData ? updateAdmiValues(adminInitialValues!, inCancelInvitation) : addAdminInitialValues,
    validationSchema: validationSchema(inCancelInvitation),
    onSubmit: (values) => handleOnUpdate(values),
  });

  // Handle on submit of edit modal
  const handleOnUpdate = async (values: IFormValues) => {
    const response: IUpdateAdminResponse = await updateAdminMutation(
      getSpecificDataForApiCall(selectedAction!, values, item.uid),
    );
    const { data } = response;

    if (data?.success) {
      toggleModal();
      formik.resetForm();
    }
  };

  //Modifying action list as per the status
  useEffect(() => {
    //Added this check to avoid rerendering
    if (isOpen) {
      handleActionList(item.login_status, setActionList, isCurrentUser, activeAdminCount);
    }
  }, [isOpen]);

  // useEffect(() => {
  //   if (selectedAction !== null) {
  //     refetch();
  //   }
  // }, [selectedAction]);

  return (
    <CustomActionPopoverComponent
      actionListArray={actionList}
      formik={formik}
      isOpen={isOpen}
      togglePopoverOpen={togglePopoverOpen}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      selectedAction={selectedAction || ""}
      setSelectedAction={setSelectedAction}
      width={selectedAction === CANCEL_INVITATION ? 700 : 500}
      isPrimaryButtonDisabled={!disableButtonCondition && !(formik.isValid && formik.dirty)}
      className="rs-org-modal rs-org-modal-sm"
    >
      <AdminModalBody formik={formik} selectedAction={selectedAction!} />
    </CustomActionPopoverComponent>
  );
};

export default ActionPopoverContainer;
