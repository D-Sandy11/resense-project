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
  const deptNames = ["a", "b", "c", "d", "e", "f", "g", "h", "i"];
  const rows = [];
  for (let i = 0; i < deptNames.length; i += 4) {
    const rowButtons = deptNames.slice(i, i + 4).map((name, index) => (
      <AntdCol span={4} key={index}>
        <AntdButton
          onClick={() => handleEditClick(name)}
          type="link"
          className="rs-org-btn-link fw-normal fs-4 px-0 py-0"
        >
          {name}
        </AntdButton>
      </AntdCol>
    ));
    rows.push(
      <AntdRow key={i} gutter={20} className="wp100">
        {rowButtons}
      </AntdRow>,
    );
  }

  return (
    <AntdFlex vertical className="py-0.75">
      <AntdFlex vertical className="py-0.5" gap={20}>
        <AntdFlex className="px-4 py-0.5" style={{ backgroundColor: themeConfig.token.hawkesBlue }}>
          <Text className="fs-5 fw-bold" style={{ color: themeConfig.token.colorPrimary }}>
            {translator("accessRights.userTypes.nonAcademicDept")}
          </Text>
        </AntdFlex>
        <AntdFlex vertical gap={12} className="px-4">
          {rows}
        </AntdFlex>
        {/* <AntdFlex vertical gap={12}>
          <AntdFlex className="px-4">
            <AntdRow gutter={20} className="wp100">
              <AntdCol span={5}>
                <AntdButton
                  onClick={() => {
                    handleEditClick(OFFICE);
                  }}
                  type="link"
                  className="rs-org-btn-link fw-normal fs-4 px-0 py-0"
                >
                  office
                </AntdButton>
              </AntdCol>
              <AntdCol span={5}>
                <AntdButton
                  onClick={() => {
                    handleEditClick(DEPT_FOR_TEST);
                  }}
                  type="link"
                  className="rs-org-btn-link fw-normal fs-4 px-0 py-0"
                >
                  dept test
                </AntdButton>
              </AntdCol>
            </AntdRow>
          </AntdFlex>
          <AntdFlex className="px-4">
            <AntdRow gutter={20} className="wp100">
              <AntdCol span={5}>
                <AntdButton
                  onClick={() => {
                    handleEditClick(LIBRARY);
                  }}
                  type="link"
                  className="rs-org-btn-link fs-4 fw-normal px-0 py-0"
                >
                  library
                </AntdButton>
              </AntdCol>
              <AntdCol span={5}>
                <AntdButton
                  onClick={() => {
                    handleEditClick(NEW_DEPT);
                  }}
                  type="link"
                  className="rs-org-btn-link fw-normal fs-4 px-0 py-0"
                >
                  New dept
                </AntdButton>
              </AntdCol>
            </AntdRow>
          </AntdFlex>
        </AntdFlex> */}
        <AntdFlex className="px-4 py-0.5" style={{ backgroundColor: themeConfig.token.hawkesBlue }}>
          <Text className="fs-5 fw-bold" style={{ color: themeConfig.token.colorPrimary }}>
            {translator("accessRights.userTypes.academicDept")}
          </Text>
        </AntdFlex>
        <AntdFlex className="px-4">
          <AntdRow gutter={40}>
            {/* gutter for border */}
            {/* span for AntdCol width */}
            <AntdCol span={10}>
              <AntdFlex vertical gap={12} className="rs-card p-0.75" align="flex-start">
                <Text className="fs-3 fw-medium" style={{ color: themeConfig.token.textBlack }}>
                  {" "}
                  {translator("accessRights.userTypes.diploma")}
                </Text>{" "}
                <AntdButton
                  onClick={() => {
                    handleEditClick(D_TEACHING_ALL);
                  }}
                  type="link"
                  className="rs-org-btn-link fw-normal fs-4 px-0 py-0"
                >
                  {translator("accessRights.userTypes.dTeachingAll")}
                </AntdButton>
                <AntdButton
                  onClick={() => {
                    handleEditClick(D_NON_TEACHING_ALL);
                  }}
                  type="link"
                  className="rs-org-btn-link fw-normal fs-4 px-0 py-0"
                >
                  {translator("accessRights.userTypes.dNonTeachingAll")}
                </AntdButton>
              </AntdFlex>
            </AntdCol>

            <AntdCol span={14}>
              <AntdFlex vertical gap={12} className="rs-card p-0.75" align="flex-start">
                <Text className="fs-3 fw-medium" style={{ color: themeConfig.token.textBlack }}>
                  {translator("accessRights.userTypes.ugPgPhd")}
                </Text>
                <AntdButton
                  onClick={() => {
                    handleEditClick(UG_TECHING_FY);
                  }}
                  type="link"
                  className="rs-org-btn-link fw-normal fs-4 px-0 py-0"
                >
                  {translator("accessRights.userTypes.ugTeachingFY")}
                </AntdButton>
                <AntdButton
                  onClick={() => {
                    handleEditClick(UG_NON_TEACHING_FY);
                  }}
                  type="link"
                  className="rs-org-btn-link fw-normal fs-4 px-0 py-0"
                >
                  {translator("accessRights.userTypes.ugNonTeachingFY")}
                </AntdButton>
                <AntdButton
                  onClick={() => {
                    handleEditClick(UG_TEACHING_ALL);
                  }}
                  type="link"
                  className="rs-org-btn-link fw-normal fs-4 px-0 py-0"
                >
                  {translator("accessRights.userTypes.ugTeachingAll")}
                </AntdButton>
                <AntdButton
                  onClick={() => {
                    handleEditClick(UG_NON_TEACHING_ALL);
                  }}
                  type="link"
                  className="rs-org-btn-link fw-normal fs-4 px-0 py-0"
                >
                  {translator("accessRights.userTypes.ugNonTeachingAll")}
                </AntdButton>
              </AntdFlex>
            </AntdCol>
          </AntdRow>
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
            <UserTypesAccessRightsModal getAccessRightsData={getAccessRightsData} userType={userType} />
          </CustomModal>
        )}
      </AntdFlex>
    </AntdFlex>
  );
};

export default EmployeesUserTypesAccessRights;
