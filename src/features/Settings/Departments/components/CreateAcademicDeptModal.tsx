import React from "react";

import {
  AntdFlex,
  Typography,
  AntdDivider,
  AntdForm,
  AntdInput,
  Select,
  AntdCol,
  AntdRow,
  AntdCheckbox,
  AntdRadio,
} from "@/core/AntdWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import translator from "@/i18n/translator";

import { ICreateAcademicModal, IEducationalUnitOption } from "@/features/Settings/Departments/department2";
import { ACADEMIC } from "@/features/Settings/constants";

import { orgType } from "@/features/Settings/Departments/utils";
import { NO, YES } from "@/features/Academics/EvaluationTools/Tools/constants";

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
  handleShowPrefix,
  handleRunProgram,
  handleFirstYearUGDepartmentChanged,
  isOptionTypeUniversity,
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
                          onEduUnitChanged(option as IEducationalUnitOption);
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
                    {values.showPrefix && (
                      <AntdInput
                        value={values.deptCodePreFix}
                        disabled
                        style={{
                          textAlign: "center",
                          width: `${(values?.deptCodePreFix?.length || 0) + 3}em`,
                          borderTopRightRadius: "0px",
                          borderBottomRightRadius: "0px",
                        }}
                      />
                    )}
                    <AntdInput
                      name="departmentCode"
                      style={
                        values.showPrefix
                          ? { borderTopLeftRadius: "0px", borderBottomLeftRadius: "0px" }
                          : { width: "100%" }
                      }
                      placeholder={translator("settings.departments.departmentCode")}
                      value={values.departmentCode}
                      onChange={handleChange}
                    />
                  </AntdFlex>
                  {organisationType == orgType.UNIVERSITY && !isOptionTypeUniversity && (
                    <AntdCheckbox
                      style={{ marginTop: "6px" }}
                      onChange={(e) => handleShowPrefix(e.target.checked)}
                      checked={values.showPrefix}
                    >
                      {translator("settings.departments.prefixEducationalUnit")}
                    </AntdCheckbox>
                  )}
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          </AntdFlex>

          <AntdDivider />
          <Text>{translator("settings.departments.runUnderDepartment")}</Text>
          <AntdForm.Item>
            <AntdRadio.Group
              value={values.run_programs_under_department}
              onChange={(e) => handleRunProgram(e.target.value)}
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
            >
              <AntdRadio value={true}>{YES}</AntdRadio>
              <AntdRadio value={false}>{NO}</AntdRadio>
            </AntdRadio.Group>
          </AntdForm.Item>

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
                    disabled={values.is_this_first_year_ug_department}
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

          {!values.is_this_first_year_ug_department && (
            <>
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
                        touched.subFacultyOfStudy && errors.subFacultyOfStudy
                          ? translator(errors.subFacultyOfStudy)
                          : ""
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
            </>
          )}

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
                      onEduUnitChanged(option as IEducationalUnitOption);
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
                    {values.showPrefix && (
                      <AntdInput
                        value={values.deptCodePreFix}
                        disabled
                        style={{ width: "50px", borderTopRightRadius: "0px", borderBottomRightRadius: "0px" }}
                      />
                    )}
                    <AntdInput
                      name="departmentCode"
                      style={values.showPrefix ? { borderTopLeftRadius: "0px", borderBottomLeftRadius: "0px" } : {}}
                      placeholder={translator("settings.departments.departmentCode")}
                      value={values.departmentCode}
                      onChange={handleChange}
                    />
                  </AntdFlex>
                  {organisationType == orgType.UNIVERSITY && (
                    <AntdCheckbox
                      style={{ marginTop: "6px" }}
                      onChange={(e) => handleShowPrefix(e.target.checked)}
                      checked={values.showPrefix}
                    >
                      {translator("settings.departments.prefixEducationalUnit")}
                    </AntdCheckbox>
                  )}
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
