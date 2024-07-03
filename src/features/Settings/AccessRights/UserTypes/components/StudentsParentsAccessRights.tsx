import React, { useState } from "react";

import { AntdButton, AntdFlex } from "@/core/AntdWrappers";

import AccessRightsTable from "@/shared/AccessRightsTable/AccessRightsTable";
import UserTypesAccessRightsModal from "./UserTypesAccessRights";
import CustomModal from "@/shared/CustomModal";

import translator from "@/i18n/translator";
import { useGetUserTypesAccessRightsQuery, useUpdateUserTypesAccessRightsMutation } from "../api";

const StudentParentsAccessRights: React.FC = () => {
  const [editAccessRightsModal, setEditAccessRightsModal] = useState(false);

  const toggleEditAccessRightsModal = () => {
    setEditAccessRightsModal(!editAccessRightsModal);
  };

  const handleEditClick = () => {
    toggleEditAccessRightsModal();
  };

  const { data: userTypesAccessRights } = useGetUserTypesAccessRightsQuery();

  useUpdateUserTypesAccessRightsMutation;
  const userType = "user type";

  const getAccessRightsData = (data) => {
    console.log("access rights data -------------------", data);
  };

  const updateAccessRightsClick = () => {};

  return (
    <AntdFlex vertical>
      <AntdFlex>
        <AntdButton onClick={handleEditClick}>Edit</AntdButton>
      </AntdFlex>
      {editAccessRightsModal && (
        <CustomModal
          title={`${translator("accessRights.accessRights")}`}
          isOpen={editAccessRightsModal}
          closable={false}
          footer={null}
          width={500}
          primaryButtonText={translator("modal.edit")}
          cancelText={translator("modal.cancelButtonText")}
          handlePrimaryButtonClick={updateAccessRightsClick}
          handleOnCancel={toggleEditAccessRightsModal}
          className="full-screen-modal"
        >
          <UserTypesAccessRightsModal getAccessRightsData={getAccessRightsData} userType={userType} />
        </CustomModal>
      )}
      {/* show mode */}

      <AccessRightsTable mode={"view"} accessRigthsData={userTypesAccessRights} />
    </AntdFlex>
  );
};

export default StudentParentsAccessRights;
