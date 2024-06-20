import React from "react";
import { AntdFlex, Typography, AntdDivider, AntdForm, AntdInput, Select, AntdCheckbox } from "@/core/AntdWrappers";

import { ACADEMIC, CLOSE_PROGRAM } from "@/features/Settings/constants";

import { IEditAcademicModal } from "@/features/Settings/Departments/department";

import translator from "@/i18n/translator";

const { Title } = Typography;

const EditAcademicDeptModal: React.FC<IEditAcademicModal> = ({
  setFieldValue,
  handleChange,
  values,
  errors,
  touched,
  departmentData,
  eduLevelData,
  commencementYearData,
  educationalUnitData,
  facultyData,
  subFacultyData,
  handleFacultyChange,
  handleEduLevelChange,
  selectedAction,
}) => {
  const departmentDetailData = departmentData?.data?.attributes;

  return (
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
            options={educationalUnitData}
            disabled={selectedAction == CLOSE_PROGRAM}
          />
        </AntdForm.Item>
      </AntdFlex>
      <AntdFlex vertical gap="small">
        <AntdFlex>
          <Title level={5}>{translator("settings.departments.nameAndcode")}</Title>
        </AntdFlex>

        <AntdFlex gap="large">
          <AntdForm.Item
            label={translator("settings.departments.departmentName")}
            validateStatus={touched.name && errors.name ? "error" : ""}
            help={touched.name && errors.name ? translator(errors.name) : ""}
          >
            <AntdInput
              name="name"
              placeholder={translator("settings.departments.departmentName")}
              value={values.name}
              onChange={handleChange}
              disabled={selectedAction == CLOSE_PROGRAM}
            />
          </AntdForm.Item>

          <AntdForm.Item
            label={translator("settings.departments.departmentCode")}
            validateStatus={touched.code && errors.code ? "error" : ""}
            help={touched.code && errors.code ? translator(errors.code) : ""}
          >
            <AntdInput
              name="code"
              placeholder={translator("settings.departments.departmentCode")}
              value={values.code}
              onChange={handleChange}
              disabled={departmentDetailData?.has_program || selectedAction == CLOSE_PROGRAM}
            />
          </AntdForm.Item>
        </AntdFlex>
      </AntdFlex>

      {/* We need this if only we have academic level */}

      {departmentDetailData?.type == ACADEMIC && (
        <>
          <AntdDivider />
          <AntdFlex vertical>
            <AntdFlex>
              <Title level={5}>{translator("settings.departments.eduLevel")}</Title>
            </AntdFlex>

            <AntdForm.Item
              label={translator("settings.departments.eduLevel")}
              validateStatus={touched.edu_levels && errors.edu_levels ? "error" : ""}
              help={touched.edu_levels && errors.edu_levels ? translator(errors.edu_levels) : ""}
            >
              <Select
                placeholder={translator("settings.selectHere")}
                onChange={(value) => {
                  setFieldValue("edu_levels", value);
                  handleEduLevelChange(value);
                }}
                value={values.edu_levels}
                options={eduLevelData}
                disabled={departmentDetailData?.has_program || selectedAction == CLOSE_PROGRAM}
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
                validateStatus={touched.faculty_of_study && errors.faculty_of_study ? "error" : ""}
                help={touched.faculty_of_study && errors.faculty_of_study ? translator(errors.faculty_of_study) : ""}
              >
                <Select
                  placeholder={translator("settings.selectHere")}
                  onChange={(value) => {
                    setFieldValue("faculty_of_study", value);
                    handleFacultyChange(value);
                  }}
                  value={values.faculty_of_study}
                  options={facultyData}
                  disabled={departmentDetailData?.has_program || selectedAction == CLOSE_PROGRAM}
                />
              </AntdForm.Item>

              <AntdForm.Item
                label={translator("settings.departments.subFacultyOfStudy")}
                validateStatus={touched.subfaculty_of_study && errors.subfaculty_of_study ? "error" : ""}
                help={
                  touched.subfaculty_of_study && errors.subfaculty_of_study
                    ? translator(errors.subfaculty_of_study)
                    : ""
                }
              >
                <Select
                  mode="multiple"
                  placeholder="Select here"
                  value={values.subfaculty_of_study}
                  onChange={(value) => setFieldValue("subfaculty_of_study", value)}
                  options={subFacultyData}
                  disabled={selectedAction == CLOSE_PROGRAM}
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
              validateStatus={touched.commencement_year && errors.commencement_year ? "error" : ""}
              help={touched.commencement_year && errors.commencement_year ? translator(errors.commencement_year) : ""}
            >
              <Select
                placeholder={translator("settings.selectHere")}
                onChange={(value) => setFieldValue("commencement_year", value)}
                value={values.commencement_year}
                options={commencementYearData}
                disabled={selectedAction == CLOSE_PROGRAM}
              />
            </AntdForm.Item>
          </AntdFlex>
        </>
      )}
      {selectedAction == CLOSE_PROGRAM && (
        <>
          <AntdDivider />

          <AntdFlex vertical align="flex-start" gap="large">
            <AntdFlex>
              <Title level={5}>{translator("settings.departments.closureYear")}</Title>
            </AntdFlex>
            <AntdFlex vertical gap="middle">
              <AntdCheckbox>{translator("settings.departments.departmentActiveWarning")}</AntdCheckbox>
            </AntdFlex>

            <AntdForm.Item
              label={translator("settings.departments.closureYear")}
              validateStatus={touched.closureYear && errors.closureYear ? "error" : ""}
              help={touched.closureYear && errors.closureYear ? translator(errors.closureYear) : ""}
            >
              <Select
                placeholder={translator("settings.selectHere")}
                onChange={(value) => setFieldValue("closureYear", value)}
                value={departmentDetailData?.closureYear}
                style={{ width: "100%" }}
              >
                <Select.Option value="2023-24" name="closureYear">
                  2023-24
                </Select.Option>
                <Select.Option value="2024-25" name="closureYear">
                  2024-25
                </Select.Option>
              </Select>
            </AntdForm.Item>
          </AntdFlex>
        </>
      )}
    </AntdForm>
  );
};

export default EditAcademicDeptModal;
