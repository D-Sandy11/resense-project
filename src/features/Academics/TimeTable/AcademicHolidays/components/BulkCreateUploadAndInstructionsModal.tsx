import React from "react";

import {
  AntdBadge,
  AntdButton,
  AntdCard,
  AntdCol,
  AntdDivider,
  AntdFlex,
  AntdForm,
  AntdRow,
  AntdSelect,
  AntdTypography,
  AntdUpload,
  Steps,
} from "@/core/AntdWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import translator from "@/i18n/translator";

import { validationSchema } from "../utils";

import { UNIVERSITY } from "@/features/Employees/EmployeesRecords/constants";
import { IBulkCreateUploadAndInstructionsModal } from "../AcademicHolidays";

const { Text } = AntdTypography;
const { Item } = AntdForm;

const BulkCreateUploadAndInstructionsModal: React.FC<IBulkCreateUploadAndInstructionsModal> = ({
  orgType,
  employeeDropdownList,
  handleOnDownload,
  handleEducationalUnitChange,
  handleFileUpload,
  bulkCreateForm,
  handleBulkYearChange,
  establishmentYearsOptions,
  isImportBtnDisabled,
}) => {
  const instructionsList = [
    translator("employee.employeeRecord.modal.instructionsList1"),
    translator("employee.employeeRecord.modal.instructionsList2"),
  ];

  return (
    <AntdFlex vertical={true} gap={"middle"}>
      <AntdFlex className="rs-org-steps-wrap rs-org-fixed-steps bg-light">
        <Steps
          className="rs-org-steps align-center"
          size="small"
          current={0}
          items={[
            { title: translator("employee.employeeRecord.modal.downloadAndUploadStep") },
            { title: translator("employee.employeeRecord.modal.previewAndImportStep") },
          ]}
        />
      </AntdFlex>
      <AntdFlex vertical={true} gap={"middle"} className="pt-3.5">
        <React.Fragment>
          <AntdTypography.Title level={5}>
            {translator("employee.employeeRecord.modal.selectionTitle")}
          </AntdTypography.Title>
          <AntdFlex>
            <AntdForm className="wp100" form={bulkCreateForm}>
              <AntdRow className="edu-field">
                {orgType === UNIVERSITY && (
                  <AntdCol span={8} className="edu-field">
                    <CustomAsteriskMark value={translator("academicHolidays.modal.educationalUnit")} />
                    <Item name="edu_unit_uid" rules={validationSchema().educational_unit}>
                      <AntdSelect
                        className="wp100"
                        placeholder={translator("academicHolidays.placeholder.selectEducationaList")}
                        options={employeeDropdownList}
                        onChange={(value: string) => handleEducationalUnitChange(value)}
                      />
                    </Item>
                  </AntdCol>
                )}
                <AntdCol span={8} className="edu-field">
                  <CustomAsteriskMark value={translator("academicHolidays.modal.year")} />
                  <Item name="calendar_year" rules={validationSchema().calendar_year}>
                    <AntdSelect
                      className="wp100"
                      placeholder={translator("academicHolidays.placeholder.selectCalendarYear")}
                      options={establishmentYearsOptions}
                      onChange={(value: string) => handleBulkYearChange(value)}
                    />
                  </Item>
                </AntdCol>
              </AntdRow>
            </AntdForm>
          </AntdFlex>
          <AntdDivider />
        </React.Fragment>
        <AntdFlex gap={25}>
          <AntdCol span={12}>
            <AntdCard className="upload-card">
              <AntdRow>
                <Text className="fw-bold upload-title">
                  {translator("employee.employeeRecord.modal.uploadDataTitle")}
                </Text>
              </AntdRow>
              <AntdFlex vertical gap={12}>
                <AntdRow>
                  <AntdFlex gap={8}>
                    <AntdBadge
                      count={1}
                      style={{
                        backgroundColor: "#ffffff",
                        color: "#0F63BD",
                        border: "1px solid #0F63BD",
                      }}
                      showZero
                    />
                    <Text className="text-upload">
                      {translator("employee.employeeRecord.modal.uploadDataListText1")}
                      <AntdButton
                        disabled={isImportBtnDisabled}
                        className="template"
                        type="link"
                        onClick={handleOnDownload}
                      >
                        {translator("employee.employeeRecord.modal.excelTemplateText")}
                      </AntdButton>
                    </Text>
                  </AntdFlex>
                </AntdRow>
                <AntdRow>
                  <AntdFlex gap={8}>
                    <AntdBadge
                      count={2}
                      style={{
                        backgroundColor: "#ffffff",
                        color: "#0F63BD",
                        border: "1px solid #0F63BD",
                      }}
                      showZero
                    />
                    <Text className="text-upload">
                      {translator("employee.employeeRecord.modal.uploadDataListText2")}
                    </Text>
                  </AntdFlex>
                </AntdRow>
                <AntdRow>
                  <AntdFlex gap={8}>
                    <AntdBadge
                      count={3}
                      style={{
                        backgroundColor: "#ffffff",
                        color: "#0F63BD",
                        border: "1px solid #0F63BD",
                      }}
                      showZero
                    />
                    <Text className="text-upload">
                      {translator("employee.employeeRecord.modal.uploadDataListText3")}
                    </Text>
                  </AntdFlex>
                </AntdRow>
                <AntdRow>
                  <AntdFlex gap={8}>
                    <AntdBadge
                      count={4}
                      style={{
                        backgroundColor: "#ffffff",
                        color: "#0F63BD",
                        border: "1px solid #0F63BD",
                      }}
                      showZero
                    />
                    <Text className="text-upload">
                      {translator("employee.employeeRecord.modal.uploadDataListText4")}
                    </Text>
                    <AntdUpload accept=".xlsx,.xls" beforeUpload={() => false} onChange={handleFileUpload} maxCount={1}>
                      <AntdButton disabled={isImportBtnDisabled} className="upload-button" type="primary">
                        {translator("employee.employeeRecord.modal.uploadExcelText")}
                      </AntdButton>
                    </AntdUpload>
                  </AntdFlex>
                </AntdRow>
              </AntdFlex>
            </AntdCard>
          </AntdCol>
          <AntdCol span={12}>
            <AntdCard className="upload-card">
              <AntdRow>
                <Text className="fw-bold upload-title">
                  {translator("employee.employeeRecord.modal.instructionsTitle")}
                </Text>
              </AntdRow>
              <AntdFlex vertical gap={12}>
                {instructionsList.map((text, index) => (
                  <AntdRow key={index}>
                    <AntdFlex gap={8}>
                      <AntdBadge
                        count={index + 1}
                        style={{
                          backgroundColor: "#ffffff",
                          color: "#0F63BD",
                          border: "1px solid #0F63BD",
                        }}
                      />
                      <Text className="text-upload">{text}</Text>
                    </AntdFlex>
                  </AntdRow>
                ))}
              </AntdFlex>
            </AntdCard>
          </AntdCol>
        </AntdFlex>
      </AntdFlex>
    </AntdFlex>
  );
};

export default BulkCreateUploadAndInstructionsModal;
