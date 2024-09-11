/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";

import { AntdCol, AntdRow, AntdFlex, AntdButton, AntdTypography } from "@/core/AntdWrappers";

import CustomModal from "@/shared/CustomModal";
import UserTypesAccessRightsModal from "./UserTypesAccessRights";

import translator from "@/i18n/translator";

import { themeConfig } from "@/ThemeConfig";
import { USER_TYPES_EMPLOYEES } from "../constants";
import {
  useGetEmployeesDataQuery,
  useGetUserTypesAccessRightsQuery,
  useUpdateUserTypesAccessRightsMutation,
} from "../api";
import {
  AccessRight,
  formatAccessRightsToApiData,
  transformAccessRightsData,
} from "@/shared/AccessRightsTable/FormatAccessRights";
import { skipToken } from "@reduxjs/toolkit/query";

const { Text } = AntdTypography;

const { D_TEACHING_ALL, D_NON_TEACHING_ALL, UG_TECHING_FY, UG_NON_TEACHING_FY, UG_TEACHING_ALL, UG_NON_TEACHING_ALL } =
  USER_TYPES_EMPLOYEES;

const EmployeesUserTypesAccessRights: React.FC = () => {
  const [editAccessRightsModal, setEditAccessRightsModal] = useState(false);
  const [userType, setUserType] = useState("");
  const [userUid, setUserUid] = useState("");

  const [accessRightsData, setAccessRightsData] = useState<AccessRight[]>([]);
  const [formattedAccessRights, setFormattedAccessRights] = useState<any>();

  const { data: userTypesAccessRights } = useGetUserTypesAccessRightsQuery(
    editAccessRightsModal && userUid
      ? {
          resourceable_id: userUid,
          resourceable_type: "Department",
        }
      : skipToken,
  );

  useEffect(() => {
    if (userTypesAccessRights?.data) {
      setFormattedAccessRights(transformAccessRightsData(userTypesAccessRights.data));
    }
  }, [userTypesAccessRights]);

  const [updateUserTypesAccessRights] = useUpdateUserTypesAccessRightsMutation();
  const { data } = useGetEmployeesDataQuery();

  const nonAcademicDepartments = data?.data?.non_academic_departments;
  const educationalLevels = data?.data?.educational_levels;
  const academicDepartments = data?.data?.academic_departments;

  console.log("useGetEmployeesDataQuery data", data);

  const toggleEditAccessRightsModal = () => {
    setEditAccessRightsModal(!editAccessRightsModal);
  };

  const handleEditClick = (selectedUserType: any) => {
    setUserType(selectedUserType?.name);
    setUserUid(selectedUserType?.uid);
    toggleEditAccessRightsModal();
  };

  // const userType = "user type";
  const getAccessRightsData = (data: any) => {
    setAccessRightsData(data);
  };

  // const updateAccessRightsClick = () => {
  //   // const updateData: {
  //   //   id: ,
  //   //   accessRightsData: ,
  //   // }
  //   // const response = updateUserTypesAccessRights();
  //   // if (response?.data?.success) {
  //   // }
  // };

  const updateAccessRightsClick = async () => {
    const accessRightsApiData = formatAccessRightsToApiData(accessRightsData, userUid, "Department");

    const response = await updateUserTypesAccessRights(accessRightsApiData);

    if (response?.data?.success) {
      toggleEditAccessRightsModal();
    }
  };

  const rows = [];
  for (let i = 0; i < nonAcademicDepartments?.length; i += 4) {
    const rowButtons = nonAcademicDepartments?.slice(i, i + 4).map((dept: any, index: number) => (
      <AntdCol span={4} key={index}>
        <AntdButton
          onClick={() => handleEditClick(dept)}
          type="link"
          className="rs-org-btn-link fw-normal fs-4 px-0 py-0"
        >
          {dept.name}
        </AntdButton>
      </AntdCol>
    ));
    rows.push(
      <AntdRow key={i} gutter={20} className="wp100">
        {rowButtons}
      </AntdRow>,
    );
  }

  // const deptNames = ["a", "b", "c", "d", "e", "f", "g", "h", "i"];
  // const rows = [];
  // for (let i = 0; i < deptNames.length; i += 4) {
  //   const rowButtons = deptNames.slice(i, i + 4).map((name, index) => (
  //     <AntdCol span={6} key={index}>
  //       <AntdButton onClick={() => handleEditClick(name)} type="link">
  //         {name}
  //       </AntdButton>
  //     </AntdCol>
  //   ));
  //   rows.push(<AntdRow key={i}>{rowButtons}</AntdRow>);
  // }

  return (
    <AntdFlex vertical className="py-0.75">
      <AntdFlex vertical className="py-0.5" gap={20}>
        {nonAcademicDepartments?.length !== 0 && (
          <>
            <AntdFlex className="px-4 py-0.5" style={{ backgroundColor: themeConfig.token.hawkesBlue }}>
              <Text className="fs-5 fw-bold" style={{ color: themeConfig.token.colorPrimary }}>
                {translator("accessRights.userTypes.nonAcademicDept")}
              </Text>
            </AntdFlex>
            <AntdFlex vertical gap={12} className="px-4">
              {rows}
            </AntdFlex>
          </>
        )}
        {(educationalLevels?.length !== 0 || academicDepartments?.length !== 0) && (
          <>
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
                  {educationalLevels?.a_diploma && (
                    <AntdFlex vertical gap={12} className="rs-card p-0.75" align="flex-start">
                      <Text className="fs-3 fw-medium" style={{ color: themeConfig.token.textBlack }}>
                        {translator("accessRights.userTypes.diploma")}
                      </Text>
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
                  )}
                </AntdCol>
                {/* educational_levels */}
                <AntdCol span={14}>
                  <AntdFlex vertical gap={12} className="rs-card p-0.75" align="flex-start">
                    {/* <Text className="fs-3 fw-medium" style={{ color: themeConfig.token.textBlack }}>
                      {educationalLevels?.ug && translator("accessRights.userTypes.ug")}/
                      {educationalLevels?.pg && translator("accessRights.userTypes.pg")}/
                      {educationalLevels?.phd && translator("accessRights.userTypes.phd")}
                    </Text> */}

                    <Text className="fs-3 fw-medium" style={{ color: themeConfig.token.textBlack }}>
                      {[
                        educationalLevels?.b_ug && translator("accessRights.userTypes.ug"),
                        educationalLevels?.c_pg && translator("accessRights.userTypes.pg"),
                        educationalLevels?.d_phd && translator("accessRights.userTypes.phd"),
                      ]
                        .filter(Boolean) // Removes any falsy values (like false, null, or undefined)
                        .join("/")}
                      {/* Joins the array with a slash */}
                    </Text>

                    {educationalLevels?.b_ug && academicDepartments?.first_year_department && (
                      <>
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
                      </>
                    )}
                    {(educationalLevels?.b_ug || educationalLevels?.c_pg || educationalLevels?.d_phd) && (
                      <>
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
                      </>
                    )}
                  </AntdFlex>
                </AntdCol>
              </AntdRow>
            </AntdFlex>
          </>
        )}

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
              userType={userType}
              accessRightsData={formattedAccessRights}
            />
          </CustomModal>
        )}
      </AntdFlex>
    </AntdFlex>
  );
};

export default EmployeesUserTypesAccessRights;
