import React from "react";
import {
  AntdFlex,
  Typography,
  AntdDivider,
  AntdForm,
  AntdInput,
  Select,
  AntdCheckbox,
  AntdCol,
  AntdRow,
  AntdRadio,
} from "@/core/AntdWrappers";

import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import translator from "@/i18n/translator";
import { orgType } from "@/features/Settings/Departments/utils";

import { ACADEMIC, CLOSE_PROGRAM } from "@/features/Settings/constants";
import { IEditAcademicModal, IEducationalUnitOption } from "@/features/Settings/Departments/department2";
import { NO, YES } from "@/features/Academics/EvaluationTools/Tools/constants";

const { Title, Text } = Typography;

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
  organisationType,
  onEduUnitChanged,
  selectedClubbedVal,
  closureYearDropdownValues,
  handleShowPrefix,
  handleRunProgram,
  handleFirstYearUGDepartmentChanged,
  isOptionTypeUniversity,
}) => {
  const departmentDetailData = departmentData?.data?.attributes;

  return (
    <AntdForm layout="vertical" className="wp100">
      {organisationType == orgType.UNIVERSITY && (
        <>
          <AntdFlex vertical gap="small" align="flex-start">
            <Text className="fs-5 fw-medium">{translator("settings.departments.eduUnit")}</Text>
            <CustomAsteriskMark value={translator("settings.departments.eduUnit")} />
            <AntdForm.Item
              wrapperCol={{ span: 10 }}
              className="wp100"
              validateStatus={touched.eduUnit && errors.eduUnit ? "error" : ""}
              help={touched.eduUnit && errors.eduUnit ? translator(errors.eduUnit) : ""}
            >
              <Select
                placeholder={translator("settings.selectHere")}
                showSearch
                filterOption={(input, option) =>
                  typeof option?.label === "string" && option.label.toLowerCase().includes(input.toLowerCase())
                }
                onChange={(value, option) => {
                  setFieldValue("eduUnit", value);
                  onEduUnitChanged(option as IEducationalUnitOption);
                }}
                value={values.eduUnit}
                options={educationalUnitData}
                disabled={selectedAction == CLOSE_PROGRAM || departmentDetailData?.is_seeded}
              />
            </AntdForm.Item>
          </AntdFlex>
          <AntdDivider />
        </>
      )}

      <AntdFlex vertical gap="small">
        <Text className="fs-5 fw-medium">{translator("settings.departments.nameAndcode")}</Text>
        <AntdRow className="wp100" gutter={60}>
          <AntdCol span={12}>
            <CustomAsteriskMark value={translator("settings.departments.departmentName")} />
            <AntdForm.Item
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
          </AntdCol>
          <AntdCol span={8}>
            <CustomAsteriskMark value={translator("settings.departments.departmentCode")} />
            <AntdForm.Item
              validateStatus={touched.departmentCode && errors.departmentCode ? "error" : ""}
              help={touched.departmentCode && errors.departmentCode ? translator(errors.departmentCode) : ""}
            >
              <AntdFlex>
                {values.showPrefix && (
                  <AntdInput
                    value={values.deptCodePreFix}
                    disabled
                    style={{
                      width: `${(values?.deptCodePreFix?.length || 0) + 3}em`,
                      borderTopRightRadius: "0px",
                      borderBottomRightRadius: "0px",
                    }}
                  />
                )}
                <AntdInput
                  name="departmentCode"
                  style={values.showPrefix ? { borderTopLeftRadius: "0px", borderBottomLeftRadius: "0px" } : {}}
                  placeholder={translator("settings.departments.departmentCode")}
                  value={values.departmentCode}
                  onChange={handleChange}
                  disabled={selectedAction == CLOSE_PROGRAM}
                />
              </AntdFlex>
              {organisationType == orgType.UNIVERSITY && !isOptionTypeUniversity && (
                <AntdCheckbox
                  style={{ marginTop: "6px" }}
                  onChange={(e) => handleShowPrefix(e.target.checked)}
                  checked={values.showPrefix}
                  disabled={selectedAction == CLOSE_PROGRAM}
                >
                  {translator("settings.departments.prefixEducationalUnit")}
                </AntdCheckbox>
              )}
            </AntdForm.Item>
          </AntdCol>
        </AntdRow>
      </AntdFlex>

      {/* We need this if only we have academic level */}

      {departmentDetailData?.type == ACADEMIC && (
        <>
          <AntdDivider />
          <Text>{translator("settings.departments.runUnderDepartment")}</Text>
          <AntdForm.Item>
            <AntdRadio.Group
              value={values.run_programs_under_department}
              onChange={(e) => handleRunProgram(e.target.value)}
              disabled={selectedAction == CLOSE_PROGRAM}
            >
              <AntdRadio value={true}>{YES}</AntdRadio>
              <AntdRadio value={false}>{NO}</AntdRadio>
            </AntdRadio.Group>
          </AntdForm.Item>

          <Text>{translator("settings.departments.isFirstYearUg")}</Text>
          <AntdForm.Item>
            <AntdRadio.Group
              value={values.is_this_first_year_ug_department}
              onChange={(e) => handleFirstYearUGDepartmentChanged(e.target.value)}
              disabled={selectedAction == CLOSE_PROGRAM}
            >
              <AntdRadio value={true}>{YES}</AntdRadio>
              <AntdRadio value={false}>{NO}</AntdRadio>
            </AntdRadio.Group>
          </AntdForm.Item>

          <AntdDivider />
          <AntdFlex vertical>
            <AntdFlex>
              <Title level={5}>{translator("settings.departments.eduLevel")}</Title>
            </AntdFlex>
            <AntdForm.Item
              wrapperCol={{ span: 10 }}
              className="wp100"
              label={translator("settings.departments.eduLevel")}
              validateStatus={touched.edu_levels && errors.edu_levels ? "error" : ""}
              help={touched.edu_levels && errors.edu_levels ? translator(errors.edu_levels) : ""}
            >
              <AntdFlex>
                <Select
                  placeholder={translator("settings.selectHere")}
                  onChange={(value) => {
                    setFieldValue("edu_levels", [value]);
                    handleEduLevelChange(value);
                  }}
                  value={values.edu_levels}
                  options={eduLevelData}
                  disabled={
                    departmentDetailData?.has_program ||
                    selectedAction == CLOSE_PROGRAM ||
                    departmentDetailData?.is_seeded ||
                    values.is_this_first_year_ug_department
                  }
                />
                {/* As per requirement I am adding this condition to show "UG/PG/PHD" selected in disabled input */}
                {selectedClubbedVal !== "" && (
                  <AntdInput value={selectedClubbedVal} disabled style={{ width: "150px", marginLeft: "8px" }} />
                )}
              </AntdFlex>
            </AntdForm.Item>
          </AntdFlex>

          {!values.is_this_first_year_ug_department && (
            <>
              <AntdDivider />
              <AntdFlex vertical align="flex-start">
                <Title level={5}>{translator("settings.departments.facultyOfStudy")}</Title>

                <AntdRow className="wp100" gutter={60}>
                  <AntdCol span={12}>
                    <AntdForm.Item
                      label={translator("settings.departments.facultyOfStudy")}
                      validateStatus={touched.faculty_of_study && errors.faculty_of_study ? "error" : ""}
                      help={
                        touched.faculty_of_study && errors.faculty_of_study ? translator(errors.faculty_of_study) : ""
                      }
                    >
                      <Select
                        placeholder={translator("settings.selectHere")}
                        onChange={(value) => {
                          setFieldValue("faculty_of_study", value);
                          handleFacultyChange(value);
                        }}
                        value={values.faculty_of_study}
                        options={facultyData}
                        disabled={
                          departmentDetailData?.has_program ||
                          selectedAction == CLOSE_PROGRAM ||
                          departmentDetailData?.is_seeded
                        }
                      />
                    </AntdForm.Item>
                  </AntdCol>

                  <AntdCol span={12}>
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
                        placeholder={translator("settings.selectHere")}
                        value={values.subfaculty_of_study}
                        onChange={(value) => setFieldValue("subfaculty_of_study", value)}
                        options={subFacultyData}
                        disabled={selectedAction == CLOSE_PROGRAM || departmentDetailData?.is_seeded}
                      />
                    </AntdForm.Item>
                  </AntdCol>
                </AntdRow>
              </AntdFlex>
            </>
          )}
          <AntdDivider />

          <AntdFlex vertical align="flex-start">
            <Title level={5}>{translator("settings.departments.commencementYear")}</Title>
            <AntdRow className="wp100" gutter={60}>
              <AntdCol span={12}>
                <AntdForm.Item
                  label={translator("settings.departments.commencementYear")}
                  validateStatus={touched.commencement_year && errors.commencement_year ? "error" : ""}
                  help={
                    touched.commencement_year && errors.commencement_year ? translator(errors.commencement_year) : ""
                  }
                >
                  <Select
                    placeholder={translator("settings.selectHere")}
                    onChange={(value) => setFieldValue("commencement_year", value)}
                    value={values.commencement_year}
                    options={commencementYearData}
                    disabled={selectedAction == CLOSE_PROGRAM || departmentDetailData?.is_seeded}
                  />
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          </AntdFlex>
        </>
      )}
      {selectedAction == CLOSE_PROGRAM && (
        <>
          <AntdDivider />

          <AntdFlex vertical align="flex-start">
            <Title level={5}>{translator("settings.departments.closureYear")}</Title>

            <AntdFlex vertical>
              <AntdCheckbox>{translator("settings.departments.departmentActiveWarning")}</AntdCheckbox>
            </AntdFlex>
            <AntdRow className="wp100" gutter={60}>
              <AntdCol span={12}>
                <AntdForm.Item
                  label={translator("settings.departments.closureYear")}
                  validateStatus={touched.closureYear && errors.closureYear ? "error" : ""}
                  help={touched.closureYear && errors.closureYear ? translator(errors.closureYear) : ""}
                >
                  {/* TODO : Will add Closure year APIs */}
                  <Select
                    placeholder={translator("settings.selectHere")}
                    onChange={(value) => setFieldValue("closureYear", value)}
                    value={departmentDetailData?.closureYear}
                    options={closureYearDropdownValues}
                  />
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          </AntdFlex>
        </>
      )}
    </AntdForm>
  );
};

export default EditAcademicDeptModal;
