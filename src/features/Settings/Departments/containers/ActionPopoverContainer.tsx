import React, { useEffect, useState } from "react";
import { skipToken } from "@reduxjs/toolkit/query";
import { useFormik } from "formik";

import { AntdList, AntdPopver } from "@/core/AntdWrappers";
import { MoreOutlined } from "@/core/AntdIconsWrappers";
import CustomModal from "@/shared/CustomModal";
import DepartmentModalBody from "@/features/Settings/Departments/components/DepartmentModalBody";

import {
  getSpecificDataForApiCall,
  handleActionList,
  modalConfig,
  updateAdmiValues,
  validationSchema,
} from "@/features/Settings/Departments/utils";
import { IAdminColumn, IFormValues, IUpdateAdminResponse } from "@/features/Settings/Departments/department";
import { IDepartmentColumn } from "@/features/Settings/Departments/department";
//import { useFetchAdminQuery, useUpdateAdminMutation } from "@/features/Settings/Admins/api";
import session from "@/utils/helpers/session";
import translator from "@/i18n/translator";

import { LOGGED_IN_USER } from "@/utils/constants/appConstants";
import {
  ACTIVATE_USER,
  CANCEL_INVITATION,
  DEACTIVATE_USER,
  DELETE_USER,
  EDIT_USER,
  RESEND_INVITATION,
} from "@/features/Settings/constants";

interface IActionPopoverContainer {
  item: IDepartmentColumn;
}

const ActionPopoverContainer: React.FC<IActionPopoverContainer> = ({ item }) => {
  const { data } = session.getItem(LOGGED_IN_USER);

  // Maintaining list of actions to show in popover
  const [actionList, setActionList] = useState([EDIT_USER, DELETE_USER]);
  // Maintaining the selected action name
  const [selectedAction, setSelectedAction] = useState<string | null>(null);

  //   // Update admin mutation
  //   const [updateAdminMutation] = useUpdateAdminMutation();

  //   //Query to fetch selected admin data
  //   const { data: adminData, refetch } = useFetchAdminQuery(
  //     selectedAction
  //       ? {
  //           uid: item.uid,
  //         }
  //       : skipToken,
  //   );

  //Action Popover state and toggler function
  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  //Edit Modal state and toggler function
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  //If the listing item is current user
  //const isCurrentUser = data?.attributes?.uid === item?.uid;

  //To check weather to diable button on these modals
  const disableButtonCondition =
    selectedAction === ACTIVATE_USER || selectedAction === DEACTIVATE_USER || selectedAction === RESEND_INVITATION;
  const inCancelInvitation = selectedAction === CANCEL_INVITATION;

  // Formik hook
  const formik = useFormik({
    enableReinitialize: true,
    // initialValues: adminData
    //   ? updateAdmiValues(adminData?.data?.attributes, inCancelInvitation)
    //   : { email: "", name: "" },
    initialValues: {},
    validationSchema: validationSchema(inCancelInvitation),
    //onSubmit: (values) => handleOnUpdate(values),
    onSubmit: (values) => {
      console.log("values" + values);
    },
  });

  // Handle on submit of edit modal
  //   const handleOnUpdate = async (values: IFormValues) => {
  //     const { data }: IUpdateAdminResponse = await updateAdminMutation(
  //       getSpecificDataForApiCall(selectedAction!, values, item.uid),
  //     );
  //     data?.success && toggleModal();
  //     data?.success && formik.resetForm();
  //   };

  // Handle on cancel of modal
  const handleOnCancel = () => {
    toggleModal();
    formik.resetForm();
  };

  // Content of the popver i.e listing of actions
  const popoverContent = () => {
    return (
      <AntdList
        size="small"
        bordered={false}
        dataSource={actionList}
        renderItem={(item) => (
          <AntdList.Item
            onClick={() => {
              setSelectedAction(item);
              togglePopoverOpen();
              toggleModal();
            }}
          >
            {item}
          </AntdList.Item>
        )}
      />
    );
  };

  //   //Modifying action list as per the status
  //   useEffect(() => {
  //     //Added this check to avoid rerendering
  //     if (isOpen) {
  //       handleActionList(item.status, setActionList, isCurrentUser, activeAdminCount);
  //     }
  //   }, [isOpen]);

  //   useEffect(() => {
  //     if (selectedAction !== null) {
  //       refetch();
  //     }
  //   }, [selectedAction]);

  return (
    <>
      <AntdPopver
        trigger="click"
        content={popoverContent}
        placement="bottomRight"
        open={isOpen}
        onOpenChange={togglePopoverOpen}
      >
        <MoreOutlined />
      </AntdPopver>
      <CustomModal
        title={translator(modalConfig[selectedAction!]?.title) || ""}
        isOpen={isModalOpen}
        closable={false}
        footer={null}
        width={selectedAction === CANCEL_INVITATION ? 700 : 500}
        primaryButtonText={translator(modalConfig[selectedAction!]?.primaryButtonText) || ""}
        isDanger={modalConfig[selectedAction!]?.primaryButtonType === "danger" || false}
        cancelText={translator("settings.admins.cancelButtonText")}
        handlePrimaryButtonClick={formik.handleSubmit}
        //isPrimaryButtonDisabled={!disableButtonCondition && !(formik.isValid && formik.dirty)}
        handleOnCancel={handleOnCancel}
      >
        <DepartmentModalBody formik={formik} selectedAction={selectedAction!} />
      </CustomModal>
    </>
  );
};

export default ActionPopoverContainer;
