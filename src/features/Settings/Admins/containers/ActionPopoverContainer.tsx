import React, { useEffect, useState } from "react";
import { useFormik } from "formik";

import { AntdList } from "@/core/AntdWrappers";
import ActionPopoverComponent from "@/features/Settings/Admins/components/ActionPopoverComponent";

import { addAdminInitialValues, validationSchema } from "@/features/Settings/Admins/utils";
import { IAdminColumn, IModalConfig } from "@/features/Settings/Admins/admins";
import { ACTIVE, INACTIVE } from "@/features/Settings/constants";
import {
  ACTIVATE_USER,
  CANCEL_INVITATION,
  DEACTIVATE_USER,
  DELETE_USER,
  EDIT_USER,
  RESEND_INVITATION,
} from "@/features/Settings/constants";

interface IActionPopoverContainer {
  item: IAdminColumn;
}

const ActionPopoverContainer: React.FC<IActionPopoverContainer> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleAddAdmin = () => setIsModalOpen(!isModalOpen);

  const [actionList, setActionList] = useState([""]);
  const [selectedAction, setSelectedAction] = useState("");

  const formik = useFormik({
    initialValues: addAdminInitialValues,
    validationSchema: validationSchema,
    onSubmit: (values, { setSubmitting }) => {
      //Remove is console after API implementation.
      console.log("Form submitted with values:", values);
      setSubmitting(false);
    },
  });

  const handleFormSubmit = () => {
    formik.handleSubmit();
  };

  const handleActionList = () => {
    if (item.status === ACTIVE) {
      return setActionList([EDIT_USER, DELETE_USER, DEACTIVATE_USER]);
    } else if (item.status === INACTIVE) {
      return setActionList([EDIT_USER, DELETE_USER, ACTIVATE_USER]);
    } else {
      return setActionList([EDIT_USER, DELETE_USER, RESEND_INVITATION, CANCEL_INVITATION]);
    }
  };

  const handleOnClick = (item: string) => {
    switch (item) {
      case EDIT_USER:
        setSelectedAction(EDIT_USER);
        togglePopoverOpen();
        toggleAddAdmin();
        break;
      case DELETE_USER:
        setSelectedAction(DELETE_USER);
        togglePopoverOpen();
        toggleAddAdmin();
        break;
      case ACTIVATE_USER:
        setSelectedAction(ACTIVATE_USER);
        togglePopoverOpen();
        toggleAddAdmin();
        break;
      case DEACTIVATE_USER:
        setSelectedAction(DEACTIVATE_USER);
        togglePopoverOpen();
        toggleAddAdmin();
        break;
      case RESEND_INVITATION:
        setSelectedAction(RESEND_INVITATION);
        togglePopoverOpen();
        toggleAddAdmin();
        break;
      case CANCEL_INVITATION:
        setSelectedAction(CANCEL_INVITATION);
        togglePopoverOpen();
        toggleAddAdmin();
        break;
      default:
        break;
    }
  };

  const modalConfig: IModalConfig = {
    [EDIT_USER]: { title: "Edit Admin Details", primaryButtonText: "Update", primaryButtonType: "Primary" },
    [ACTIVATE_USER]: { title: "Activate Admin", primaryButtonText: "Activate", primaryButtonType: "Primary" },
    [DELETE_USER]: { title: "Delete Admin", primaryButtonText: "Delete", primaryButtonType: "danger" },
    [DEACTIVATE_USER]: { title: "Deactivate Admin", primaryButtonText: "Deactivate", primaryButtonType: "danger" },
    [RESEND_INVITATION]: { title: "Resend Invite", primaryButtonText: "Resend", primaryButtonType: "danger" },
    [CANCEL_INVITATION]: {
      title: "Cancel Admin Invite",
      primaryButtonText: "Cancel Invitation",
      primaryButtonType: "danger",
    },
  };

  const popoverContent = () => {
    return (
      <AntdList
        size="small"
        bordered={false}
        dataSource={actionList}
        renderItem={(item) => <AntdList.Item onClick={() => handleOnClick(item)}>{item}</AntdList.Item>}
      />
    );
  };

  useEffect(() => {
    handleActionList();
  }, [item.status]);

  return (
    <ActionPopoverComponent
      popoverContent={popoverContent}
      isOpen={isOpen}
      togglePopoverOpen={togglePopoverOpen}
      modalConfig={modalConfig}
      selectedAction={selectedAction}
      isModalOpen={isModalOpen}
      handleFormSubmit={handleFormSubmit}
      toggleAddAdmin={toggleAddAdmin}
      formik={formik}
    />
  );
};

export default ActionPopoverContainer;
