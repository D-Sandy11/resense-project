import React from "react";

import {
  AntdButton,
  AntdCard,
  AntdCol,
  AntdDivider,
  AntdRow,
  AntdSpace,
  AntdTag,
  AntdTypography,
} from "@/core/AntdWrappers";
import { DownloadOutlined, EyeOutlined } from "@/core/AntdIconsWrappers";

import translator from "@/i18n/translator";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import { IDepartmentDeleteProps, IDocument } from "@/features/VisionAndMission/DepartmentLevel/department";

const { Text, Paragraph, Title } = AntdTypography;

const DepartmentDeleteModal: React.FC<IDepartmentDeleteProps> = ({
  item,
  components,
  selectedEducationalistLabel,
  selectedDepartmentLabel,
  filesListArray,
  handleDownloadFile,
  handleViewFileClick,
}) => {
  return (
    <AntdCard>
      <AntdRow gutter={16}>
        <AntdCol span={12}>
          <CustomAsteriskMark value={translator("visiosnAndMission.universityOrInstitue.educationalUnit")} />
          <Paragraph>{selectedEducationalistLabel}</Paragraph>
        </AntdCol>
        <AntdCol span={12}>
          <CustomAsteriskMark value={translator("visiosnAndMission.department.deptName")} />
          <Paragraph>{selectedDepartmentLabel}</Paragraph>
        </AntdCol>
      </AntdRow>
      <AntdRow gutter={16}>
        <AntdCol span={12}>
          <CustomAsteriskMark value={translator("visiosnAndMission.universityOrInstitue.fromYear")} />
          <Paragraph>{item.attributes.from_year}</Paragraph>
        </AntdCol>
        <AntdCol span={12}>
          <CustomAsteriskMark value={translator("visiosnAndMission.universityOrInstitue.toYear")} />
          <Paragraph>{item.attributes.to_year}</Paragraph>
        </AntdCol>
      </AntdRow>
      <AntdDivider />
      <Title level={5}>{translator("visiosnAndMission.universityOrInstitue.vision")}:</Title>
      <CustomAsteriskMark value={translator("visiosnAndMission.universityOrInstitue.vision")} />
      <Paragraph>{item.attributes.vision}</Paragraph>

      <Text> {translator("visiosnAndMission.universityOrInstitue.approvedBy")}</Text>
      <Paragraph strong>S{item.attributes.vision_approved_in}</Paragraph>
      <AntdDivider />

      <Title level={5}>{translator("visiosnAndMission.universityOrInstitue.mission")}:</Title>
      <CustomAsteriskMark value={translator("visiosnAndMission.universityOrInstitue.mission")} />
      <Paragraph>{item.attributes.mission}</Paragraph>
      <Text> {translator("visiosnAndMission.universityOrInstitue.approvedBy")}</Text>
      <Paragraph strong>{item.attributes.mission_approved_in}</Paragraph>
      <AntdDivider />
      <Title level={5}>{translator("visiosnAndMission.universityOrInstitue.mission_components")}:</Title>
      <AntdRow gutter={16}>
        {components.map((componentData, index) => (
          <AntdCol key={componentData.uid || index}>
            <AntdTag color="blue">M{componentData.label}</AntdTag>
            <Text>{componentData.description}</Text>
          </AntdCol>
        ))}
      </AntdRow>
      <AntdDivider />
      <Title level={5}>{translator("visiosnAndMission.universityOrInstitue.documentForReference")}:</Title>
      <Text>{translator("visiosnAndMission.universityOrInstitue.noDocumentUploaded")}:</Text>
      <AntdRow>
        <ul>
          {Object.entries(filesListArray)?.map(([f_uid, files]) => {
            const documents = files as IDocument[];

            return documents.map((fileUrl: IDocument) => {
              if (f_uid !== item.attributes.uid) return null;

              return (
                <li key={fileUrl.attributes.url}>
                  <AntdSpace>
                    {fileUrl.attributes.file_name}
                    <AntdButton icon={<EyeOutlined />} onClick={() => handleViewFileClick(fileUrl.attributes.url)} />
                    <AntdButton
                      icon={<DownloadOutlined />}
                      onClick={() => handleDownloadFile(fileUrl.attributes.url)}
                    />
                  </AntdSpace>
                </li>
              );
            });
          })}
        </ul>
      </AntdRow>
    </AntdCard>
  );
};

export default DepartmentDeleteModal;
