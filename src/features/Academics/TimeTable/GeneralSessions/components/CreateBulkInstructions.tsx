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

import { IBulkCreateUploadAndInstructionsModal } from "../GeneralSession";

const { Text } = AntdTypography;

const BulkCreateUploadAndInstructionsModal: React.FC<IBulkCreateUploadAndInstructionsModal> = ({
  handleOnDownload,
  handleFileUpload,
}) => {
  const instructionsList = [
    translator("timetable.modal.instructionsList1"),
    translator("timetable.modal.instructionsList2"),
  ];
  return (
    <AntdFlex vertical={true} gap={"middle"}>
      <AntdFlex className="rs-org-steps-wrap rs-org-fixed-steps bg-light">
        <Steps
          className="rs-org-steps align-center"
          size="small"
          current={0}
          items={[
            { title: translator("timetable.modal.downloadAndUploadStep") },
            { title: translator("timetable.modal.previewAndImportStep") },
          ]}
        />
      </AntdFlex>
      <AntdFlex vertical={true} gap={"middle"} className="pt-3.5">
        <AntdFlex gap={25}>
          <AntdCol span={12}>
            <AntdCard className="upload-card">
              <AntdRow>
                <Text className="fw-bold upload-title">{translator("timetable.modal.uploadDataTitle")}</Text>
              </AntdRow>
              <AntdFlex vertical gap={12}>
                <AntdRow>
                  <AntdFlex gap={8}>
                    <AntdBadge
                      count={1}
                      // TODO: Add styles in style.scss
                      style={{
                        backgroundColor: "#ffffff",
                        color: "#0F63BD",
                        border: "1px solid #0F63BD",
                      }}
                      showZero
                    />
                    <Text className="text-upload">
                      {translator("timetable.modal.uploadDataListText1")}
                      <AntdButton className="template" type="link" onClick={handleOnDownload}>
                        {translator("timetable.modal.excelTemplateText")}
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
                    <Text className="text-upload">{translator("timetable.modal.uploadDataListText2")}</Text>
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
                    <Text className="text-upload">{translator("timetable.modal.uploadDataListText3")}</Text>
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
                    <Text className="text-upload">{translator("timetable.modal.uploadDataListText4")}</Text>
                    <AntdUpload accept=".xlsx,.xls" beforeUpload={() => false} onChange={handleFileUpload} maxCount={1}>
                      <AntdButton className="upload-button" type="primary">
                        {translator("timetable.modal.uploadExcelText")}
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
                <Text className="fw-bold upload-title">{translator("timetable.modal.instructionsTitle")}</Text>
              </AntdRow>
              <AntdFlex vertical gap={12}>
                {instructionsList.map((text, index) => (
                  <AntdRow key={index}>
                    <AntdFlex gap={8}>
                      <AntdBadge
                        count={index + 1}
                        // TODO: Add styles in style.scss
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
