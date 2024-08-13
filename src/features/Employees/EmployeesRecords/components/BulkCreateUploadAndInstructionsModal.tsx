import React from "react";

import {
  AntdBadge,
  AntdButton,
  AntdCard,
  AntdCol,
  AntdFlex,
  AntdRow,
  AntdTypography,
  AntdUpload,
  Steps,
} from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

import { IBulkCreateUploadAndInstructionsModal } from "@/features/Employees/EmployeesRecords/employeeRecord";

import "./style.scss";

const { Text, Title } = AntdTypography;

const BulkCreateUploadAndInstructionsModal: React.FC<IBulkCreateUploadAndInstructionsModal> = ({
  handleOnDownload,
  handleFileUpload,
}) => {
  const instructionsList = [
    translator("employee.employeeRecord.modal.instructionsList1"),
    translator("employee.employeeRecord.modal.instructionsList2"),
  ];
  return (
    <AntdFlex vertical={true} gap={"middle"}>
      <AntdFlex className="rs-org-steps-wrap py-1">
        <Steps
          className="rs-org-steps align-center jst-center"
          size="small"
          current={0}
          items={[
            { title: translator("employee.employeeRecord.modal.downloadAndUploadStep") },
            { title: translator("employee.employeeRecord.modal.previewAndImportStep") },
          ]}
        />
      </AntdFlex>
      <AntdFlex gap={25}>
        <AntdCol span={12}>
          <AntdCard className="upload-card">
            <AntdRow>
              <Title>{translator("employee.employeeRecord.modal.uploadDataTitle")}</Title>
            </AntdRow>
            <AntdRow>
              <Text>
                <AntdBadge
                  count={1}
                  style={{
                    backgroundColor: "#ffffff",
                    color: "#0F63BD",
                    border: "2px solid #0F63BD",
                  }}
                  showZero
                />
                {translator("employee.employeeRecord.modal.uploadDataListText1")}
                <AntdButton type="link" onClick={handleOnDownload}>
                  {translator("employee.employeeRecord.modal.excelTemplateText")}
                </AntdButton>
              </Text>
            </AntdRow>
            <AntdRow>
              <AntdBadge
                count={2}
                style={{
                  backgroundColor: "#ffffff",
                  color: "#0F63BD",
                  border: "2px solid #0F63BD",
                }}
                showZero
              />
              <Text>{translator("employee.employeeRecord.modal.uploadDataListText2")}</Text>
            </AntdRow>
            <AntdRow>
              <AntdBadge
                count={3}
                style={{
                  backgroundColor: "#ffffff",
                  color: "#0F63BD",
                  border: "2px solid #0F63BD",
                }}
                showZero
              />
              <Text>{translator("employee.employeeRecord.modal.uploadDataListText3")}</Text>
            </AntdRow>
            <AntdRow>
              <AntdBadge
                count={4}
                style={{
                  backgroundColor: "#ffffff",
                  color: "#0F63BD",
                  border: "2px solid #0F63BD",
                }}
                showZero
              />
              <Text>
                {translator("employee.employeeRecord.modal.uploadDataListText4")}
                <AntdUpload accept=".xlsx,.xls" beforeUpload={() => false} onChange={handleFileUpload} maxCount={1}>
                  <AntdButton type="primary">{translator("employee.employeeRecord.modal.uploadExcelText")}</AntdButton>
                </AntdUpload>
              </Text>
            </AntdRow>
          </AntdCard>
        </AntdCol>
        <AntdCol span={12}>
          <AntdCard className="upload-card">
            <AntdRow>
              <Title>{translator("employee.employeeRecord.modal.instructionsTitle")}</Title>
            </AntdRow>
            {instructionsList.map((text, index) => (
              <AntdRow key={index}>
                <AntdCol span={1} key={index}>
                  <AntdBadge
                    count={index + 1}
                    style={{
                      backgroundColor: "#ffffff",
                      color: "#0F63BD",
                      border: "2px solid #0F63BD",
                    }}
                  />
                </AntdCol>
                <Text>{text}</Text>
              </AntdRow>
            ))}
          </AntdCard>
        </AntdCol>
      </AntdFlex>
    </AntdFlex>
  );
};

export default BulkCreateUploadAndInstructionsModal;
