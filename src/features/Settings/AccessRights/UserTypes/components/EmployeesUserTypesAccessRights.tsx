import React, { useState } from "react";

import { AntdCol, AntdRow, AntdCard, AntdFlex, AntdButton, AntdTypography } from "@/core/AntdWrappers";

import CustomModal from "@/shared/CustomModal";
import UserTypesAccessRightsModal from "./UserTypesAccessRights";

import translator from "@/i18n/translator";

import { themeConfig } from "@/ThemeConfig";
import { USER_TYPES_EMPLOYEES } from "../constants";
import { useUpdateUserTypesAccessRightsMutation } from "../api";

const { Text } = AntdTypography;

const {
  OFFICE,
  LIBRARY,
  DEPT_FOR_TEST,
  NEW_DEPT,
  D_TEACHING_ALL,
  D_NON_TEACHING_ALL,
  UG_TECHING_FY,
  UG_NON_TEACHING_FY,
  UG_TEACHING_ALL,
  UG_NON_TEACHING_ALL,
} = USER_TYPES_EMPLOYEES;

const EmployeesUserTypesAccessRights: React.FC = () => {
  const [editAccessRightsModal, setEditAccessRightsModal] = useState(false);
  const [userType, setUserType] = useState("");

  const [updateUserTypesAccessRights] = useUpdateUserTypesAccessRightsMutation();

  const toggleEditAccessRightsModal = () => {
    setEditAccessRightsModal(!editAccessRightsModal);
  };

  const handleEditClick = (selectedUserType: string) => {
    setUserType(selectedUserType);
    toggleEditAccessRightsModal();
  };

  // const userType = "user type";

  const getAccessRightsData = (data) => {
    console.log("access rights data -------------------", data);
  };

  const updateAccessRightsClick = () => {
    // const updateData: {
    //   id: ,
    //   accessRightsData: ,
    // }

    // const response = updateUserTypesAccessRights();

    // if (response?.data?.success) {

    // }
  };

  return (
    <>
      <AntdFlex>{translator("accessRights.userTypes.nonAcademicDept")}</AntdFlex>
      <AntdRow>
        <AntdCol span={4}>
          <AntdButton
            onClick={() => {
              handleEditClick(OFFICE);
            }}
            type="link"
          >
            office
          </AntdButton>
        </AntdCol>
        <AntdCol span={4}>
          <AntdButton
            onClick={() => {
              handleEditClick(DEPT_FOR_TEST);
            }}
            type="link"
          >
            dept test
          </AntdButton>
        </AntdCol>
      </AntdRow>
      <AntdRow>
        <AntdCol span={4}>
          <AntdButton
            onClick={() => {
              handleEditClick(LIBRARY);
            }}
            type="link"
          >
            library
          </AntdButton>
        </AntdCol>
        <AntdCol span={4}>
          <AntdButton
            onClick={() => {
              handleEditClick(NEW_DEPT);
            }}
            type="link"
          >
            New dept
          </AntdButton>
        </AntdCol>
      </AntdRow>

      <AntdFlex>{translator("accessRights.userTypes.academicDept")}</AntdFlex>
      <AntdRow gutter={6}>
        {/* gutter for border */}
        {/* span for AntdCol width */}
        <AntdCol span={4}>
          <AntdCard style={{ borderColor: themeConfig.token.secondaryGrey }} bordered={true}>
            <Text> {translator("accessRights.userTypes.diploma")}</Text>{" "}
            <AntdButton
              onClick={() => {
                handleEditClick(D_TEACHING_ALL);
              }}
              type="link"
            >
              {translator("accessRights.userTypes.dTeachingAll")}
            </AntdButton>
            <AntdButton
              onClick={() => {
                handleEditClick(D_NON_TEACHING_ALL);
              }}
              type="link"
            >
              {translator("accessRights.userTypes.dNonTeachingAll")}
            </AntdButton>
          </AntdCard>
        </AntdCol>

        <AntdCol span={8}>
          <AntdCard style={{ borderColor: themeConfig.token.secondaryGrey }} bordered={true}>
            <Text>{translator("accessRights.userTypes.ugPgPhd")}</Text>
            <AntdButton
              onClick={() => {
                handleEditClick(UG_TECHING_FY);
              }}
              type="link"
            >
              {translator("accessRights.userTypes.ugTeachingFY")}
            </AntdButton>
            <AntdButton
              onClick={() => {
                handleEditClick(UG_NON_TEACHING_FY);
              }}
              type="link"
            >
              {translator("accessRights.userTypes.ugNonTeachingFY")}
            </AntdButton>
            <AntdButton
              onClick={() => {
                handleEditClick(UG_TEACHING_ALL);
              }}
              type="link"
            >
              {translator("accessRights.userTypes.ugTeachingAll")}
            </AntdButton>
            <AntdButton
              onClick={() => {
                handleEditClick(UG_NON_TEACHING_ALL);
              }}
              type="link"
            >
              {translator("accessRights.userTypes.ugNonTeachingAll")}
            </AntdButton>
          </AntdCard>
        </AntdCol>
      </AntdRow>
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
          <UserTypesAccessRightsModal getAccessRightsData={getAccessRightsData} userType={userType} />
        </CustomModal>
      )}
    </>
  );
};

export default EmployeesUserTypesAccessRights;
