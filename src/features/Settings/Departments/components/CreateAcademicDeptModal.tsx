import React from "react";

import { AntdFlex, Typography, AntdDivider, AntdForm, AntdInput, Select, AntdCol, AntdRow } from "@/core/AntdWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import translator from "@/i18n/translator";

import { ICreateAcademicModal } from "@/features/Settings/Departments/department";
import { ACADEMIC } from "@/features/Settings/constants";

import { orgType } from "@/features/Settings/Departments/utils";
import { DefaultOptionType } from "antd/es/select";

const { Text } = Typography;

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
  organisationType,
  onEduUnitChanged,
  selectedClubbedVal,
}) => {
  return (
    <>
      {activeView == ACADEMIC ? (
        // This form is for create Academic Departments.
        <AntdForm layout="vertical" className="wp100">
          {organisationType == orgType.UNIVERSITY && (
            <>
              <AntdFlex vertical gap="small" align="flex-start">
                <Text className="fs-5 fw-medium">{translator("settings.departments.eduUnit")}</Text>

                <AntdRow className="wp100" gutter={40}>
                  <AntdCol span={8}>
                    <CustomAsteriskMark value={translator("settings.departments.eduUnit")} />
                    <AntdForm.Item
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
                          onEduUnitChanged((option as DefaultOptionType).label);
                        }}
                        value={values.eduUnit || undefined}
                        options={educationalUnitData}
                      />
                    </AntdForm.Item>
                  </AntdCol>
                </AntdRow>
              </AntdFlex>
              <AntdDivider />
            </>
          )}

          <AntdFlex vertical gap="small">
            <Text className="fs-5 fw-medium">{translator("settings.departments.nameAndcode")}</Text>
            <AntdRow className="wp100" gutter={40}>
              <AntdCol span={8}>
                <CustomAsteriskMark value={translator("settings.departments.departmentName")} />
                <AntdForm.Item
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
              </AntdCol>
              <AntdCol span={8}>
                <CustomAsteriskMark value={translator("settings.departments.departmentCode")} />
                <AntdForm.Item
                  validateStatus={touched.departmentCode && errors.departmentCode ? "error" : ""}
                  help={touched.departmentCode && errors.departmentCode ? translator(errors.departmentCode) : ""}
                >
                  <AntdFlex>
                    {values.deptCodePreFix !== "" && (
                      <AntdInput value={values.deptCodePreFix} disabled style={{ width: "50px", marginRight: "8px" }} />
                    )}
                    <AntdInput
                      name="departmentCode"
                      placeholder={translator("settings.departments.departmentCode")}
                      value={values.departmentCode}
                      onChange={handleChange}
                    />
                  </AntdFlex>
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          </AntdFlex>

          <AntdDivider />

          <AntdFlex vertical gap="small" align="flex-start">
            <Text className="fs-5 fw-medium">{translator("settings.departments.eduLevel")}</Text>
            <AntdFlex vertical className="wp100">
              <CustomAsteriskMark value={translator("settings.departments.eduLevel")} />
              <AntdForm.Item
                wrapperCol={{ span: 7 }}
                className="wp100"
                validateStatus={touched.eduLevel && errors.eduLevel ? "error" : ""}
                help={touched.eduLevel && errors.eduLevel ? translator(errors.eduLevel) : ""}
              >
                <AntdFlex>
                  <Select
                    placeholder={translator("settings.selectHere")}
                    onChange={(value) => {
                      setFieldValue("eduLevel", value);
                      handleEduLevelChange(value);
                    }}
                    value={values.eduLevel || undefined}
                    options={eduLevelData}
                  />
                  {/* As per requirement I am adding this condition to show "UG/PG/PHD" selected in disabled input */}
                  {selectedClubbedVal !== "" && (
                    <AntdInput value={selectedClubbedVal} disabled style={{ width: "150px", marginLeft: "8px" }} />
                  )}
                </AntdFlex>
              </AntdForm.Item>
            </AntdFlex>
          </AntdFlex>

          <AntdDivider />

          <AntdFlex vertical gap="small" align="flex-start">
            <Text className="fs-5 fw-medium">{translator("settings.departments.facultyOfStudy")}</Text>

            <AntdRow className="wp100" gutter={40}>
              <AntdCol span={8}>
                <CustomAsteriskMark value={translator("settings.departments.facultyOfStudy")} />
                <AntdForm.Item
                  validateStatus={touched.facultyOfStudy && errors.facultyOfStudy ? "error" : ""}
                  help={touched.facultyOfStudy && errors.facultyOfStudy ? translator(errors.facultyOfStudy) : ""}
                >
                  <Select
                    placeholder={translator("settings.selectHere")}
                    onChange={(value) => {
                      setFieldValue("facultyOfStudy", value);
                      handleFacultyChange(value);
                    }}
                    value={values.facultyOfStudy || undefined}
                    options={facultyData}
                  />
                </AntdForm.Item>
              </AntdCol>
              <AntdCol span={8}>
                <CustomAsteriskMark value={translator("settings.departments.subFacultyOfStudy")} />
                <AntdForm.Item
                  validateStatus={touched.subFacultyOfStudy && errors.subFacultyOfStudy ? "error" : ""}
                  help={
                    touched.subFacultyOfStudy && errors.subFacultyOfStudy ? translator(errors.subFacultyOfStudy) : ""
                  }
                >
                  <Select
                    mode="multiple"
                    placeholder={translator("settings.selectHere")}
                    value={values.subFacultyOfStudy || undefined}
                    onChange={(value) => setFieldValue("subFacultyOfStudy", value)}
                    options={subFacultyData}
                  />
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          </AntdFlex>

          <AntdDivider />

          <AntdFlex vertical gap="small" align="flex-start">
            <Text className="fs-5 fw-medium">{translator("settings.departments.commencementYear")}</Text>
            <AntdFlex vertical className="wp100">
              <CustomAsteriskMark value={translator("settings.departments.commencementYear")} />
              <AntdForm.Item
                wrapperCol={{ span: 7 }}
                className="wp100"
                validateStatus={touched.commencementYear && errors.commencementYear ? "error" : ""}
                help={touched.commencementYear && errors.commencementYear ? translator(errors.commencementYear) : ""}
              >
                <Select
                  placeholder={translator("settings.selectHere")}
                  onChange={(value) => setFieldValue("commencementYear", value)}
                  value={values.commencementYear || undefined}
                  options={commencementYearData}
                />
              </AntdForm.Item>
            </AntdFlex>
          </AntdFlex>
        </AntdForm>
      ) : (
        // This form is for create nonAcademic Departments.
        <AntdForm layout="vertical" className="wp100">
          {organisationType == orgType.UNIVERSITY && (
            <>
              <AntdFlex vertical gap="small" align="flex-start">
                <Text className="fs-5 fw-medium">{translator("settings.departments.eduUnit")}</Text>

                <AntdForm.Item
                  wrapperCol={{ span: 7 }}
                  className="wp100"
                  label={translator("settings.departments.eduUnit")}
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
                      onEduUnitChanged((option as DefaultOptionType).label);
                    }}
                    value={values.eduUnit || undefined}
                    options={educationalUnitData}
                  />
                </AntdForm.Item>
              </AntdFlex>
              <AntdDivider />
            </>
          )}
          <AntdFlex vertical gap="small">
            <Text className="fs-5 fw-medium">{translator("settings.departments.nameAndcode")}</Text>
            <AntdRow className="wp100" gutter={40}>
              <AntdCol span={8}>
                <CustomAsteriskMark value={translator("settings.departments.departmentName")} />
                <AntdForm.Item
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
              </AntdCol>
              <AntdCol span={8}>
                <CustomAsteriskMark value={translator("settings.departments.departmentCode")} />
                <AntdForm.Item
                  validateStatus={touched.departmentCode && errors.departmentCode ? "error" : ""}
                  help={touched.departmentCode && errors.departmentCode ? translator(errors.departmentCode) : ""}
                >
                  <AntdFlex>
                    {values.deptCodePreFix !== "" && (
                      <AntdInput value={values.deptCodePreFix} disabled style={{ width: "50px", marginRight: "8px" }} />
                    )}
                    <AntdInput
                      name="departmentCode"
                      placeholder={translator("settings.departments.departmentCode")}
                      value={values.departmentCode}
                      onChange={handleChange}
                    />
                  </AntdFlex>
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          </AntdFlex>
        </AntdForm>
      )}
    </>
  );
};

export default CreateAcademicDeptModal;
