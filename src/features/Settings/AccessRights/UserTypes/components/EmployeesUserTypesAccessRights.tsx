/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";

import { AntdCol, AntdRow, AntdFlex, AntdButton, AntdTypography } from "@/core/AntdWrappers";

import CustomModal from "@/shared/CustomModal";
import UserTypesAccessRightsModal from "./UserTypesAccessRights";

import translator from "@/i18n/translator";

import { themeConfig } from "@/ThemeConfig";
import { USER_TYPES_EMPLOYEES } from "../constants";
import {
  useCreateAccessRightsByEduLevelMutation,
  useGetEmployeesDataQuery,
  useGetUserTypesAccessRightsQuery,
} from "../api";
import {
  AccessRight,
  formatAccessRightsToApiData,
  transformAccessRightsData,
} from "@/shared/AccessRightsTable/FormatAccessRights";
import { skipToken } from "@reduxjs/toolkit/query";
import { useCreateAccessRightsMutation, useUpdateAccessRightsMutation } from "@/shared/AccessRightsTable/api";

interface EmployeeAccessRights {
  edu_level?: string[];
  employee_type?: string;
  resourceable_id?: string;
  resourceable_type?: string;
}

const { Text } = AntdTypography;

const { D_TEACHING_ALL, D_NON_TEACHING_ALL, UG_TEACHING_FY, UG_NON_TEACHING_FY, UG_TEACHING_ALL, UG_NON_TEACHING_ALL } =
  USER_TYPES_EMPLOYEES;

const EmployeesUserTypesAccessRights: React.FC = () => {
  const [editAccessRightsModal, setEditAccessRightsModal] = useState(false);
  const [userType, setUserType] = useState("");
  const [userUid, setUserUid] = useState("");

  const [accessRightsData, setAccessRightsData] = useState<AccessRight[]>([]);
  const [formattedAccessRights, setFormattedAccessRights] = useState<any>();

  const [employeeAccessRights, setEmployeeAccessRights] = useState<EmployeeAccessRights | undefined>(undefined);

  const { data: userTypesAccessRights } = useGetUserTypesAccessRightsQuery(
    editAccessRightsModal ? employeeAccessRights : skipToken,
  );

  useEffect(() => {
    if (userTypesAccessRights?.data) {
      setFormattedAccessRights(transformAccessRightsData(userTypesAccessRights.data));
    }
  }, [userTypesAccessRights]);

  const { data } = useGetEmployeesDataQuery();

  const nonAcademicDepartments = data?.data?.non_academic_departments;
  const educationalLevels = data?.data?.educational_levels;
  const academicDepartments = data?.data?.academic_departments;

  const toggleEditAccessRightsModal = () => {
    setEditAccessRightsModal(!editAccessRightsModal);
  };

  const handleEditClick = (selectedUserType: any) => {
    setUserType(selectedUserType?.name);
    setUserUid(selectedUserType?.uid);
    toggleEditAccessRightsModal();

    switch (selectedUserType?.name) {
      case D_TEACHING_ALL:
        setEmployeeAccessRights({ edu_level: ["a_diploma"], employee_type: "teaching" });
        break;
      case D_NON_TEACHING_ALL:
        setEmployeeAccessRights({ edu_level: ["a_diploma"], employee_type: "non_teaching" });
        break;
      case UG_TEACHING_FY:
        setEmployeeAccessRights({
          resourceable_id: academicDepartments.first_year_department.uid,
          resourceable_type: "Department",
          employee_type: "teaching",
        });
        break;
      case UG_NON_TEACHING_FY:
        setEmployeeAccessRights({
          resourceable_id: academicDepartments.first_year_department.uid,
          resourceable_type: "Department",
          employee_type: "non_teaching",
        });
        break;
      case UG_TEACHING_ALL:
        setEmployeeAccessRights({
          edu_level: Object.keys(educationalLevels).filter((key) => key !== "a_diploma"),
          employee_type: "teaching",
        });
        break;
      case UG_NON_TEACHING_ALL:
        setEmployeeAccessRights({
          edu_level: Object.keys(educationalLevels).filter((key) => key !== "a_diploma"),
          employee_type: "non_teaching",
        });
        break;
      default:
        setEmployeeAccessRights({
          resourceable_id: selectedUserType?.uid,
          resourceable_type: "Department",
        });
        break;
    }
  };

  const getAccessRightsData = (data: any) => {
    setAccessRightsData(data);
  };

  const [updateAccessRights] = useUpdateAccessRightsMutation();
  const [createAccessRights] = useCreateAccessRightsMutation();
  const [createAccessRightsByEduLevel] = useCreateAccessRightsByEduLevelMutation();

  const updateAccessRightsClick = async () => {
    let accessRightsApiData;
    let isNonAcademicDept = false;

    switch (userType) {
      case D_TEACHING_ALL:
        accessRightsApiData = formatAccessRightsToApiData(
          accessRightsData,
          undefined,
          undefined,
          undefined,
          "teaching",
          ["a_diploma"],
        );

        break;

      case D_NON_TEACHING_ALL:
        accessRightsApiData = formatAccessRightsToApiData(
          accessRightsData,
          undefined,
          undefined,
          undefined,
          "non_teaching",
          ["a_diploma"],
        );
        break;

      case UG_TEACHING_FY:
        accessRightsApiData = formatAccessRightsToApiData(
          accessRightsData,
          academicDepartments.first_year_department.uid,
          "Department",
          undefined,
          "teaching",
          Object.keys(educationalLevels).filter((key) => key !== "a_diploma"),
        );
        break;

      case UG_NON_TEACHING_FY:
        accessRightsApiData = formatAccessRightsToApiData(
          accessRightsData,
          academicDepartments.first_year_department.uid,
          "Department",
          undefined,
          "non_teaching",
          Object.keys(educationalLevels).filter((key) => key !== "a_diploma"),
        );
        break;

      case UG_TEACHING_ALL:
        accessRightsApiData = formatAccessRightsToApiData(
          accessRightsData,
          undefined,
          undefined,
          undefined,
          "teaching",
          Object.keys(educationalLevels).filter((key) => key !== "a_diploma"),
        );
        break;

      case UG_NON_TEACHING_ALL:
        accessRightsApiData = formatAccessRightsToApiData(
          accessRightsData,
          undefined,
          undefined,
          undefined,
          "non_teaching",
          Object.keys(educationalLevels).filter((key) => key !== "a_diploma"),
        );
        break;

      default:
        accessRightsApiData = formatAccessRightsToApiData(accessRightsData, userUid, "Department");

        if (userTypesAccessRights?.data?.[0].attributes?.user_type === "Employee") {
          if (accessRightsApiData?.access_rights) {
            accessRightsApiData = {
              ...accessRightsApiData,
              access_rights: accessRightsApiData.access_rights.map((record: any) => ({
                ...record,
                uid: null, // Set the uid field to null for each record
              })),
            };
          }

          const response = await createAccessRights(accessRightsApiData);

          if (response?.data?.success) {
            toggleEditAccessRightsModal();
          }
        } else {
          const updateResponse = await updateAccessRights(accessRightsApiData);

          if (updateResponse?.data?.success) {
            toggleEditAccessRightsModal();
          }
        }

        isNonAcademicDept = true;

        break;
    }

    if (!isNonAcademicDept) {
      const response = await createAccessRightsByEduLevel(accessRightsApiData);

      if (response?.data?.success) {
        toggleEditAccessRightsModal();
      }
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
                          handleEditClick({ name: D_TEACHING_ALL });
                        }}
                        type="link"
                        className="rs-org-btn-link fw-normal fs-4 px-0 py-0"
                      >
                        {translator("accessRights.userTypes.dTeachingAll")}
                      </AntdButton>
                      <AntdButton
                        onClick={() => {
                          handleEditClick({ name: D_NON_TEACHING_ALL });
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
                            handleEditClick({ name: UG_TEACHING_FY });
                          }}
                          type="link"
                          className="rs-org-btn-link fw-normal fs-4 px-0 py-0"
                        >
                          {translator("accessRights.userTypes.ugTeachingFY")}
                        </AntdButton>
                        <AntdButton
                          onClick={() => {
                            handleEditClick({ name: UG_NON_TEACHING_FY });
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
                            handleEditClick({ name: UG_TEACHING_ALL });
                          }}
                          type="link"
                          className="rs-org-btn-link fw-normal fs-4 px-0 py-0"
                        >
                          {translator("accessRights.userTypes.ugTeachingAll")}
                        </AntdButton>
                        <AntdButton
                          onClick={() => {
                            handleEditClick({ name: UG_NON_TEACHING_ALL });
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
