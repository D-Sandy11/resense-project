/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";

import { AntdButton, AntdFlex } from "@/core/AntdWrappers";

import AccessRightsTable from "@/shared/AccessRightsTable/AccessRightsTable";
import UserTypesAccessRightsModal from "./UserTypesAccessRights";
import CustomModal from "@/shared/CustomModal";

import translator from "@/i18n/translator";
import { useGetUserTypesAccessRightsQuery, useUpdateUserTypesAccessRightsMutation } from "../api";
import { useLocation } from "react-router-dom";
import { userTypesList } from "../utils";
import { formatAccessRightsToApiData, transformAccessRightsData } from "@/shared/AccessRightsTable/FormatAccessRights";

const StudentParentsAccessRights: React.FC = () => {
  const [editAccessRightsModal, setEditAccessRightsModal] = useState(false);

  const [accessRightsData, setAccessRightsData] = useState();

  const toggleEditAccessRightsModal = () => {
    setEditAccessRightsModal(!editAccessRightsModal);
  };

  const handleEditClick = () => {
    toggleEditAccessRightsModal();
  };

  const location = useLocation();
  const currentPath: string = location.pathname.split("/").pop() || "";

  const { data: userTypesAccessRights } = useGetUserTypesAccessRightsQuery({
    user_type: userTypesList[currentPath as keyof typeof userTypesList],
  });
  const [updateUserTypesAccessRights] = useUpdateUserTypesAccessRightsMutation();

  const [formattedAccessRights, setFormattedAccessRights] = useState<any>();

  useEffect(() => {
    if (userTypesAccessRights?.data) {
      const formattedData = transformAccessRightsData(userTypesAccessRights.data);
      setFormattedAccessRights(formattedData);
    }
  }, [userTypesAccessRights, currentPath]);

  const getAccessRightsData = (data: any) => {
    console.log("access rights data -------------------", data);
    setAccessRightsData(data);
  };

  const updateAccessRightsClick = async () => {
    console.log("accessRightsData", accessRightsData);
    const accessRightsApiData = formatAccessRightsToApiData(accessRightsData);

    const response = await updateUserTypesAccessRights(accessRightsApiData);
    if (response?.data?.success) {
      toggleEditAccessRightsModal();
    }
  };

  return (
    <AntdFlex vertical className="flex-1 ovf-y p-1" gap="small">
      <AntdFlex justify="end">
        <AntdButton onClick={handleEditClick} type="primary">
          {translator("modal.edit")}
        </AntdButton>
      </AntdFlex>
      {editAccessRightsModal && (
        <CustomModal
          title={`${translator("accessRights.accessRights")}`}
          isOpen={editAccessRightsModal}
          closable={false}
          footer={null}
          width={500}
          primaryButtonText={translator("modal.update")}
          cancelText={translator("modal.cancelButtonText")}
          handlePrimaryButtonClick={updateAccessRightsClick}
          handleOnCancel={toggleEditAccessRightsModal}
          className="full-screen-modal"
        >
          <UserTypesAccessRightsModal
            getAccessRightsData={getAccessRightsData}
            userType={userTypesList[currentPath]}
            accessRightsData={formattedAccessRights}
          />
        </CustomModal>
      )}
      {/* show mode */}
      {formattedAccessRights && <AccessRightsTable mode={"view"} accessRigthsData={formattedAccessRights} />}
    </AntdFlex>
  );
};

export default StudentParentsAccessRights;
