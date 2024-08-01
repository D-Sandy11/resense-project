import React from "react";

import {
  AntdButton,
  AntdCol,
  AntdDivider,
  AntdFlex,
  AntdRow,
  AntdSpace,
  AntdTag,
  AntdTypography,
} from "@/core/AntdWrappers";
import { DownloadOutlined, EyeOutlined } from "@/core/AntdIconsWrappers";

import translator from "@/i18n/translator";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import { IDepartmentDeleteProps, IDocument } from "@/features/VisionAndMission/DepartmentLevel/department";

const { Text, Paragraph } = AntdTypography;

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
    <AntdFlex vertical>
      <AntdFlex vertical gap="middle">
        <Text className="fs-5 fw-medium">
          {translator("visiosnAndMission.universityOrInstitue.primaryInformation")}
        </Text>
        <AntdRow gutter={16}>
          <AntdCol span={8}>
            <CustomAsteriskMark value={translator("visiosnAndMission.universityOrInstitue.educationalUnit")} />
            <Paragraph style={{ margin: 0 }} className="fs-4">
              {selectedEducationalistLabel}
            </Paragraph>
          </AntdCol>
          <AntdCol span={8}>
            <CustomAsteriskMark value={translator("visiosnAndMission.department.deptName")} />
            <Paragraph style={{ margin: 0 }} className="fs-4">
              {selectedDepartmentLabel}
            </Paragraph>
          </AntdCol>
        </AntdRow>
      </AntdFlex>
      <AntdDivider />
      <AntdFlex vertical gap="middle">
        <Text className="fs-5 fw-medium">{translator("visiosnAndMission.universityOrInstitue.academicDetails")}</Text>
        <AntdRow gutter={16}>
          <AntdCol span={4}>
            <CustomAsteriskMark value={translator("visiosnAndMission.universityOrInstitue.fromYear")} />
            <Paragraph style={{ margin: 0 }} className="fs-4">
              {item.attributes.from_year}
            </Paragraph>
          </AntdCol>
          <AntdCol span={4}>
            <CustomAsteriskMark value={translator("visiosnAndMission.universityOrInstitue.toYear")} />
            <Paragraph style={{ margin: 0 }} className="fs-4">
              {item.attributes.to_year}
            </Paragraph>
          </AntdCol>
        </AntdRow>
      </AntdFlex>
      <AntdDivider />
      <AntdFlex vertical gap="middle">
        <Text className="fs-5 fw-medium">{translator("visiosnAndMission.universityOrInstitue.vision")}:</Text>
        <AntdRow gutter={160}>
          <AntdCol span={16}>
            <CustomAsteriskMark value={translator("visiosnAndMission.universityOrInstitue.vision")} />
            <Paragraph style={{ margin: 0 }} className="fs-4">
              {item.attributes.vision}
            </Paragraph>
          </AntdCol>
          <AntdCol span={8}>
            <Text className="fs-3 form-label-text mb-0.5">
              {translator("visiosnAndMission.universityOrInstitue.approvedBy")}
            </Text>
            <Paragraph style={{ margin: 0 }} className="fs-4">
              S{item.attributes.vision_approved_in}
            </Paragraph>
          </AntdCol>
        </AntdRow>
      </AntdFlex>
      <AntdDivider />
      <AntdFlex vertical gap="middle">
        <Text className="fs-5 fw-medium">{translator("visiosnAndMission.universityOrInstitue.mission")}:</Text>
        <AntdRow gutter={160}>
          <AntdCol span={16}>
            <CustomAsteriskMark value={translator("visiosnAndMission.universityOrInstitue.mission")} />
            <Paragraph style={{ margin: 0 }} className="fs-4">
              {item.attributes.mission}
            </Paragraph>
          </AntdCol>
          <AntdCol span={8}>
            <Text className="fs-3 form-label-text mb-0.5">
              {translator("visiosnAndMission.universityOrInstitue.approvedBy")}
            </Text>
            <Paragraph strong style={{ margin: 0 }} className="fs-4">
              {item.attributes.mission_approved_in}
            </Paragraph>
          </AntdCol>
        </AntdRow>
      </AntdFlex>
      <AntdDivider />
      <AntdFlex vertical gap="middle">
        <Text className="fs-5 fw-medium">
          {translator("visiosnAndMission.universityOrInstitue.mission_components")}:
        </Text>
        <AntdRow gutter={16}>
          {components.map((componentData, index) => (
            <AntdCol key={componentData.uid || index}>
              <AntdTag color="blue">M{componentData.label}</AntdTag>
              <Text className="fs-4">{componentData.description}</Text>
            </AntdCol>
          ))}
        </AntdRow>
      </AntdFlex>
      <AntdDivider />
      <AntdFlex vertical gap="middle">
        <Text className="fs-5 fw-medium">
          {translator("visiosnAndMission.universityOrInstitue.documentForReference")}:
        </Text>
        {item.attributes.number_of_documents === 0 ? (
          <Text className="fs-4">{translator("visiosnAndMission.universityOrInstitue.noDocumentUploaded")}:</Text>
        ) : (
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
                        <AntdButton
                          icon={<EyeOutlined />}
                          onClick={() => handleViewFileClick(fileUrl.attributes.url)}
                        />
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
        )}
      </AntdFlex>
    </AntdFlex>
  );
};

export default DepartmentDeleteModal;
