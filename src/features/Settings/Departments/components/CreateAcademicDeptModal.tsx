import React from "react";

import { AntdFlex, Typography, AntdDivider, AntdForm, AntdInput, Select } from "@/core/AntdWrappers";

import { ICreateAcademicModal } from "@/features/Settings/Departments/department";

import { ACADEMIC } from "@/features/Settings/constants";

import translator from "@/i18n/translator";

const { Title } = Typography;

const CreateAcademicDeptModal: React.FC<ICreateAcademicModal> = ({
  setFieldValue,
  handleChange,
  values,
  errors,
  touched,
  eduLevelData,
  commencementYearData,
  educationalUnitData,
  facultyData,
  subFacultyData,
  handleFacultyChange,
  handleEduLevelChange,
  activeView,
}) => {
  return (
    <>
      {activeView == ACADEMIC ? (
        // This form is for create Academic Departments.
        <AntdForm layout="vertical">
          <AntdFlex vertical align="flex-start">
            <AntdFlex>
              <Title level={5}>{translator("settings.departments.eduUnit")}</Title>
            </AntdFlex>

            <AntdForm.Item
              label={translator("settings.departments.eduUnit")}
              validateStatus={touched.eduUnit && errors.eduUnit ? "error" : ""}
              help={touched.eduUnit && errors.eduUnit ? translator(errors.eduUnit) : ""}
            >
              <Select
                placeholder={translator("settings.selectHere")}
                onChange={(value) => setFieldValue("eduUnit", value)}
                value={values.eduUnit}
                style={{ width: "100%" }}
                options={educationalUnitData}
              />
            </AntdForm.Item>
          </AntdFlex>

          <AntdDivider />
          <AntdFlex vertical gap="small">
            <AntdFlex>
              <Title level={5}>{translator("settings.departments.nameAndcode")}</Title>
            </AntdFlex>

            <AntdFlex gap="large">
              <AntdForm.Item
                label={translator("settings.departments.departmentName")}
                validateStatus={touched.departmentName && errors.departmentName ? "error" : ""}
                help={touched.departmentName && errors.departmentName ? translator(errors.departmentName) : ""}
              >
                <AntdInput
                  name="departmentName"
                  placeholder={translator("settings.departments.departmentName")}
                  value={values.departmentName}
                  onChange={handleChange}
                />
              </AntdForm.Item>

              <AntdForm.Item
                label={translator("settings.departments.departmentCode")}
                validateStatus={touched.departmentCode && errors.departmentCode ? "error" : ""}
                help={touched.departmentCode && errors.departmentCode ? translator(errors.departmentCode) : ""}
              >
                <AntdInput
                  name="departmentCode"
                  placeholder={translator("settings.departments.departmentCode")}
                  value={values.departmentCode}
                  onChange={handleChange}
                />
              </AntdForm.Item>
            </AntdFlex>
          </AntdFlex>

          <AntdDivider />

          <AntdFlex vertical align="flex-start">
            <AntdFlex>
              <Title level={5}>{translator("settings.departments.eduLevel")}</Title>
            </AntdFlex>

            <AntdForm.Item
              label={translator("settings.departments.eduLevel")}
              validateStatus={touched.eduLevel && errors.eduLevel ? "error" : ""}
              help={touched.eduLevel && errors.eduLevel ? translator(errors.eduLevel) : ""}
            >
              <Select
                //mode="multiple"
                placeholder={translator("settings.selectHere")}
                onChange={(value) => {
                  setFieldValue("eduLevel", value);
                  handleEduLevelChange(value);
                }}
                value={values.eduLevel}
                style={{ width: "100%" }}
                options={eduLevelData}
              />
            </AntdForm.Item>
          </AntdFlex>

          <AntdDivider />

          <AntdFlex vertical align="flex-start">
            <AntdFlex>
              <Title level={5}>{translator("settings.departments.facultyOfStudy")}</Title>
            </AntdFlex>

            <AntdFlex gap="large">
              <AntdForm.Item
                label={translator("settings.departments.facultyOfStudy")}
                validateStatus={touched.facultyOfStudy && errors.facultyOfStudy ? "error" : ""}
                help={touched.facultyOfStudy && errors.facultyOfStudy ? translator(errors.facultyOfStudy) : ""}
              >
                <Select
                  placeholder={translator("settings.selectHere")}
                  onChange={(value) => {
                    setFieldValue("facultyOfStudy", value);
                    handleFacultyChange(value);
                  }}
                  value={values.facultyOfStudy}
                  style={{ width: "100%" }}
                  options={facultyData}
                />
              </AntdForm.Item>
              <AntdForm.Item
                label={translator("settings.departments.subFacultyOfStudy")}
                validateStatus={touched.subFacultyOfStudy && errors.subFacultyOfStudy ? "error" : ""}
                help={touched.subFacultyOfStudy && errors.subFacultyOfStudy ? translator(errors.subFacultyOfStudy) : ""}
              >
                <Select
                  mode="multiple"
                  placeholder="Select here"
                  value={values.subFacultyOfStudy}
                  onChange={(value) => setFieldValue("subFacultyOfStudy", value)}
                  options={subFacultyData}
                />
              </AntdForm.Item>
            </AntdFlex>
          </AntdFlex>

          <AntdDivider />

          <AntdFlex vertical align="flex-start">
            <AntdFlex>
              <Title level={5}>{translator("settings.departments.commencementYear")}</Title>
            </AntdFlex>

            <AntdForm.Item
              label={translator("settings.departments.commencementYear")}
              validateStatus={touched.commencementYear && errors.commencementYear ? "error" : ""}
              help={touched.commencementYear && errors.commencementYear ? translator(errors.commencementYear) : ""}
            >
              <Select
                placeholder={translator("settings.selectHere")}
                onChange={(value) => setFieldValue("commencementYear", value)}
                value={values.commencementYear}
                style={{ width: "100%" }}
                options={commencementYearData}
              />
            </AntdForm.Item>
          </AntdFlex>
        </AntdForm>
      ) : (
        // This form is for create nonAcademic Departments.
        <AntdForm layout="vertical">
          <AntdFlex vertical align="flex-start">
            <AntdFlex>
              <Title level={5}>{translator("settings.departments.eduUnit")}</Title>
            </AntdFlex>

            <AntdForm.Item
              label={translator("settings.departments.eduUnit")}
              validateStatus={touched.eduUnit && errors.eduUnit ? "error" : ""}
              help={touched.eduUnit && errors.eduUnit ? translator(errors.eduUnit) : ""}
            >
              <Select
                placeholder={translator("settings.selectHere")}
                onChange={(value) => setFieldValue("eduUnit", value)}
                value={values.eduUnit}
                style={{ width: "100%" }}
                options={educationalUnitData}
              />
            </AntdForm.Item>
          </AntdFlex>

          <AntdDivider />
          <AntdFlex vertical gap="small">
            <AntdFlex>
              <Title level={5}>{translator("settings.departments.nameAndcode")}</Title>
            </AntdFlex>

            <AntdFlex gap="large">
              <AntdForm.Item
                label={translator("settings.departments.departmentName")}
                validateStatus={touched.departmentName && errors.departmentName ? "error" : ""}
                help={touched.departmentName && errors.departmentName ? translator(errors.departmentName) : ""}
              >
                <AntdInput
                  name="departmentName"
                  placeholder={translator("settings.departments.departmentName")}
                  value={values.departmentName}
                  onChange={handleChange}
                />
              </AntdForm.Item>

              <AntdForm.Item
                label={translator("settings.departments.departmentCode")}
                validateStatus={touched.departmentCode && errors.departmentCode ? "error" : ""}
                help={touched.departmentCode && errors.departmentCode ? translator(errors.departmentCode) : ""}
              >
                <AntdInput
                  name="departmentCode"
                  placeholder={translator("settings.departments.departmentCode")}
                  value={values.departmentCode}
                  onChange={handleChange}
                />
              </AntdForm.Item>
            </AntdFlex>
          </AntdFlex>
        </AntdForm>
      )}
    </>
  );
};

export default CreateAcademicDeptModal;
