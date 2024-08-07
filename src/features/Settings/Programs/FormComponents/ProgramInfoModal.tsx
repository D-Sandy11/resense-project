import React from "react";

import {
  AntdForm,
  AntdRow,
  AntdCol,
  AntdButton,
  AntdDivider,
  AntdRadio,
  AntdInput,
  AntdTypography,
  AntdSelect,
  AntdUpload,
  AntdTooltip,
} from "@/core/AntdWrappers";
import { UploadOutlined } from "@ant-design/icons";

import translator from "@/i18n/translator";
import { IProgramInfoModalProps } from "@/features/Settings/Programs/program";
import { InfoCircleOutlined } from "@/core/AntdIconsWrappers";
import { themeConfig } from "@/ThemeConfig";

const { Option } = AntdSelect;

const ProgramInfoModal: React.FC<IProgramInfoModalProps> = ({
  form,
  cbcSelected,
  handleCbcChange,
  handleFinish,
  handleRadioChange,
  selectedOption,
  inputValue,
  handleInputChange,
}) => {
  return (
    <>
      {/* programPrimary */}
      <AntdTypography.Title level={5} className="left-align-title">
        {translator("settings.program.programInfo.programPrimary")}
      </AntdTypography.Title>

      <AntdForm form={form} layout="vertical" onFinish={handleFinish}>
        <AntdRow gutter={16}>
          {/* Program Name */}
          <AntdCol span={8}>
            <AntdForm.Item
              label={translator("settings.program.programInfo.label.programName")}
              rules={[{ required: true, message: translator("settings.program.programInfo.message.programName") }]}
            >
              <AntdInput
                name="programName"
                placeholder={translator("settings.program.programInfo.placeholder.programName")}
              />
            </AntdForm.Item>
          </AntdCol>

          {/* Program Type */}
          <AntdCol span={8}>
            <AntdForm.Item
              label={translator("settings.program.programInfo.label.programType")}
              name="programType"
              rules={[{ required: true, message: translator("settings.program.programInfo.message.programType") }]}
            >
              <AntdSelect>
                <Option value="ug">Undergraduate</Option>
                <Option value="pg">Postgraduate</Option>
                <Option value="diploma">Diploma</Option>
              </AntdSelect>
            </AntdForm.Item>
          </AntdCol>

          {/* Educational Unit (conditional based on client type) */}
          {form.getFieldValue("clientType") === "university" && (
            <AntdCol span={8}>
              <AntdForm.Item
                label={translator("settings.program.programInfo.label.educationalUnit")}
                rules={[
                  { required: true, message: translator("settings.program.programInfo.message.educationalUnit") },
                ]}
              >
                <AntdInput
                  name="educationalUnit"
                  placeholder={translator("settings.program.programInfo.placeholder.educationalUnit")}
                />
              </AntdForm.Item>
            </AntdCol>
          )}
        </AntdRow>

        <AntdRow gutter={16}>
          {/* Education Level */}
          <AntdCol span={8}>
            <AntdForm.Item
              label={translator("settings.program.programInfo.label.educationLevel")}
              name="educationLevel"
              rules={[{ required: true, message: translator("settings.program.programInfo.message.educationLevel") }]}
            >
              <AntdSelect>
                <Option value="ug">Undergraduate</Option>
                <Option value="pg">Postgraduate</Option>
                <Option value="diploma">Diploma</Option>
              </AntdSelect>
            </AntdForm.Item>
          </AntdCol>

          {/* Department */}
          <AntdCol span={8}>
            <AntdForm.Item
              label={translator("settings.program.programInfo.label.department")}
              name="department"
              rules={[{ required: true, message: translator("settings.program.programInfo.message.department") }]}
            >
              <AntdSelect>
                <Option value="dept1">Department 1</Option>
                <Option value="dept2">Department 2</Option>
                <Option value="dept3">Department 3</Option>
              </AntdSelect>
            </AntdForm.Item>
          </AntdCol>

          {/* Commencement Year */}
          <AntdCol span={8}>
            <AntdForm.Item
              label={translator("settings.program.programInfo.label.commencementYear")}
              name="commencementYear"
              rules={[{ required: true, message: translator("settings.program.programInfo.message.commencementYear") }]}
            >
              <AntdSelect>
                <Option value="2022">2022</Option>
                <Option value="2023">2023</Option>
                <Option value="2024">2024</Option>
              </AntdSelect>
            </AntdForm.Item>
          </AntdCol>
        </AntdRow>
        <AntdRow gutter={16}>
          <AntdCol span={8}>
            <AntdForm.Item
              label={
                <span>
                  {translator("settings.program.programInfo.label.EnrollmentNumber")}
                  <AntdTooltip title={translator("settings.program.programInfo.enrollmentNumber")}>
                    <InfoCircleOutlined style={{ marginLeft: 8, color: themeConfig.token.secondaryGrey }} />
                  </AntdTooltip>
                </span>
              }
              rules={[{ required: true, message: translator("settings.program.programInfo.message.EnrollmentNumber") }]}
            >
              <AntdInput
                name="EnrollmentNumber"
                placeholder={translator("settings.program.programInfo.placeholder.EnrollmentNumber")}
              />
            </AntdForm.Item>
          </AntdCol>
        </AntdRow>
        <AntdDivider />

        <AntdTypography.Title level={5}>
          {translator("settings.program.programInfo.ParentProgramfacultyTitle")}
        </AntdTypography.Title>

        <AntdRow gutter={16}>
          {/* Map to Parent Program */}
          <AntdCol span={8}>
            <AntdForm.Item
              label={
                <span>
                  {translator("settings.program.programInfo.label.parentProgram")}
                  <AntdTooltip title={translator("settings.program.programInfo.parentProgram")}>
                    <InfoCircleOutlined style={{ marginLeft: 8, color: themeConfig.token.secondaryGrey }} />
                  </AntdTooltip>
                </span>
              }
              name="parentProgram"
              rules={[{ required: true, message: translator("settings.program.programInfo.message.parentProgram") }]}
            >
              <AntdSelect>
                <Option value="parent1">Parent Program 1</Option>
                <Option value="parent2">Parent Program 2</Option>
                <Option value="parent3">Parent Program 3</Option>
              </AntdSelect>
            </AntdForm.Item>
          </AntdCol>

          {/* Faculty of Study */}
          <AntdCol span={8}>
            <AntdForm.Item
              label={translator("settings.program.programInfo.label.facultyOfStudy")}
              name="facultyOfStudy"
              rules={[{ required: true, message: translator("settings.program.programInfo.message.facultyOfStudy") }]}
            >
              <AntdSelect>
                <Option value="faculty1">Faculty 1</Option>
                <Option value="faculty2">Faculty 2</Option>
                <Option value="faculty3">Faculty 3</Option>
              </AntdSelect>
            </AntdForm.Item>
          </AntdCol>

          {/* Sub-faculty of Study */}
          <AntdCol span={8}>
            <AntdForm.Item
              label={translator("settings.program.programInfo.label.subFacultyOfStudy")}
              name="subFacultyOfStudy"
              rules={[
                { required: true, message: translator("settings.program.programInfo.message.subFacultyOfStudy") },
              ]}
            >
              <AntdSelect>
                <Option value="subfaculty1">Sub-faculty 1</Option>
                <Option value="subfaculty2">Sub-faculty 2</Option>
                <Option value="subfaculty3">Sub-faculty 3</Option>
              </AntdSelect>
            </AntdForm.Item>
          </AntdCol>
        </AntdRow>

        <AntdRow gutter={16}>
          {/* Institute Program Code */}
          <AntdCol span={8}>
            <AntdForm.Item
              label={
                <span>
                  {translator("settings.program.programInfo.label.instituteProgramCode")}
                  <AntdTooltip title={translator("settings.program.programInfo.instituteProgramCode")}>
                    <InfoCircleOutlined style={{ marginLeft: 8, color: themeConfig.token.secondaryGrey }} />
                  </AntdTooltip>
                </span>
              }
              rules={[
                { required: false, message: translator("settings.program.programInfo.message.instituteProgramCode") },
              ]}
            >
              <AntdInput
                name="instituteProgramCode"
                value={inputValue}
                onChange={handleInputChange}
                placeholder={translator("settings.program.programInfo.placeholder.instituteProgramCode")}
              />
            </AntdForm.Item>
          </AntdCol>

          {/* BluNode Program Code */}
          <AntdCol span={8}>
            <AntdForm.Item
              label={translator("settings.program.programInfo.label.blunodeProgramCode")}
              name="blunodeProgramCode"
              rules={[
                { required: true, message: translator("settings.program.programInfo.message.blunodeProgramCode") },
              ]}
            >
              <AntdRadio.Group onChange={handleRadioChange}>
                <AntdRadio value={translator("settings.program.programInfo.radioValue.systemGenerated")}>
                  {translator("settings.program.programInfo.newSystemGenerated")}
                </AntdRadio>
                <AntdRadio value={translator("settings.program.programInfo.radioValue.enterManually")}>
                  {translator("settings.program.programInfo.newEnterManually")}
                </AntdRadio>
              </AntdRadio.Group>
            </AntdForm.Item>
          </AntdCol>
          {selectedOption === translator("settings.program.programInfo.radioValue.enterManually") && (
            <AntdCol span={8}>
              <AntdForm.Item
                label={translator("settings.program.programInfo.label.programCode")}
                rules={[{ required: true, message: translator("settings.program.programInfo.message.promoCode") }]}
              >
                <AntdInput
                  name="promoCode"
                  placeholder={translator("settings.program.programInfo.placeholder.promoCode")}
                />
              </AntdForm.Item>
            </AntdCol>
          )}
        </AntdRow>
        <AntdDivider />

        <AntdTypography.Title level={5}>
          {translator("settings.program.programInfo.applicabilitydetails")}
        </AntdTypography.Title>

        <AntdRow gutter={14}>
          {/* First-Year Department Applicable */}
          <AntdCol span={8}>
            <AntdForm.Item
              label={translator("settings.program.programInfo.label.firstYearDepartmentApplicable")}
              name="firstYearDepartmentApplicable"
              rules={[
                {
                  required: true,
                  message: translator("settings.program.programInfo.message.firstYearDepartmentApplicable"),
                },
              ]}
            >
              <AntdRadio.Group>
                <AntdRadio value="yes">Yes</AntdRadio>
                <AntdRadio value="no">No</AntdRadio>
              </AntdRadio.Group>
            </AntdForm.Item>
          </AntdCol>

          {/* Branch Transfer Applicable */}
          <AntdCol span={8}>
            <AntdForm.Item
              label={translator("settings.program.programInfo.label.branchTransferApplicable")}
              name="branchTransferApplicable"
              rules={[
                {
                  required: true,
                  message: translator("settings.program.programInfo.message.branchTransferApplicable"),
                },
              ]}
            >
              <AntdRadio.Group>
                <AntdRadio value="yes">Yes</AntdRadio>
                <AntdRadio value="no">No</AntdRadio>
              </AntdRadio.Group>
            </AntdForm.Item>
          </AntdCol>
        </AntdRow>
        <AntdDivider />

        <AntdTypography.Title level={5}>
          {translator("settings.program.programInfo.cbcElectiveSystem")}
        </AntdTypography.Title>

        <AntdRow gutter={14}>
          <AntdForm.Item
            label={translator("settings.program.programInfo.label.cbcElectiveSystem")}
            name="cbcElectiveSystem"
            rules={[{ required: true, message: translator("settings.program.programInfo.message.cbcElectiveSystem") }]}
          >
            <AntdRadio.Group onChange={handleCbcChange}>
              <AntdRadio value="yes">Yes</AntdRadio>
              <AntdRadio value="no">No</AntdRadio>
            </AntdRadio.Group>
          </AntdForm.Item>
        </AntdRow>

        {/* Conditionally Render Additional Fields */}

        {cbcSelected && (
          <AntdRow gutter={14}>
            {/* Year of Implementation */}
            <AntdCol span={8}>
              <AntdForm.Item
                label={translator("settings.program.programInfo.label.yearOfImplementation")}
                name="yearOfImplementation"
                rules={[
                  { required: true, message: translator("settings.program.programInfo.message.yearOfImplementation") },
                ]}
              >
                <AntdSelect placeholder={translator("settings.program.programInfo.placeholder.selectYear")}>
                  <Option value="2023">2023</Option>
                  <Option value="2024">2024</Option>
                  <Option value="2025">2025</Option>
                  <Option value="2026">2026</Option>
                </AntdSelect>
              </AntdForm.Item>
            </AntdCol>

            {/* Link to Document */}
            <AntdCol span={8}>
              <AntdForm.Item
                label={translator("settings.program.programInfo.label.linkToDocument")}
                rules={[
                  { required: false, message: translator("settings.program.programInfo.message.linkToDocument") },
                ]}
              >
                <AntdInput
                  name="linkToDocument"
                  placeholder={translator("settings.program.programInfo.placeholder.linkToDocument")}
                />
              </AntdForm.Item>
            </AntdCol>

            {/* Document Upload */}
            <AntdForm.Item
              label={translator("settings.program.programInfo.label.documentUpload")}
              name="documentUpload"
              valuePropName="fileList"
              getValueFromEvent={(e) => (Array.isArray(e) ? e : e && [e.file])}
              rules={[{ required: false, message: translator("settings.program.programInfo.message.documentUpload") }]}
            >
              <AntdUpload
                name="file"
                action="/upload.do"
                showUploadList={false} // Hide the uploaded file list
              >
                <AntdButton icon={<UploadOutlined />}>{translator("settings.program.button.upload")}</AntdButton>
              </AntdUpload>
            </AntdForm.Item>
          </AntdRow>
        )}
      </AntdForm>
    </>
  );
};

export default ProgramInfoModal;
