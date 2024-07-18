import React from "react";

import UniversityComponentModal from "@/features/VisionAndMission/UniversityInstituteLevel/components/UniversityComponentModal";
import UniversityActionPopOver from "@/features/VisionAndMission/UniversityInstituteLevel/containers/ActionPopOverContainer";
import DownloadReportModal from "@/features/VisionAndMission/UniversityInstituteLevel/components/DownloadReportModal";

import { AntdButton, AntdCol, AntdCollapse, AntdList, AntdRow, AntdSelect, AntdTypography } from "@/core/AntdWrappers";
import { FileOutlined } from "@/core/AntdIconsWrappers";
import CustomModal from "@/shared/CustomModal";
import translator from "@/i18n/translator";

import { DOWNLOAD } from "@/features/VisionAndMission/contants";
import {
  ISelctListProps,
  IUniverSityInstituteComponentProps,
} from "@/features/VisionAndMission/UniversityInstituteLevel/univerisity";

const { Panel } = AntdCollapse;
const { Title, Text } = AntdTypography;

const UniverSityInstituteComponent: React.FC<IUniverSityInstituteComponentProps> = ({
  formik,
  data,
  fromYearList,
  toYearList,
  educationalist,
  isModalOpen,
  handleFormSubmit,
  handleOnCancel,
  components,
  handleAddComponent,
  handleComponentChange,
  handleRemoveComponent,
  selectedEducationalist,
  selectedEducationalistLabel,
  handleEducationalistChange,
  selectedAction,
  handleCreateModal,
  handleDownloadReport,
  concatenatedYears,
}) => {
  return (
    <>
      <AntdRow>
        <Title level={4}>{translator("visiosnAndMission.universityOrInstitue.title")}</Title>
      </AntdRow>
      <AntdRow gutter={16}>
        <AntdCol span={6}>
          <AntdSelect
            onChange={(value, option) => handleEducationalistChange(value, option as ISelctListProps)}
            value={selectedEducationalist ? selectedEducationalist : educationalist[0]?.value}
            options={educationalist.map((unit) => ({
              value: unit.value,
              label: unit.label,
            }))}
            onBlur={formik.handleBlur}
            className="wp100"
            placeholder={translator("visiosnAndMission.universityOrInstitue.selectEducationaList")}
          />
        </AntdCol>
      </AntdRow>
      <AntdRow justify="end">
        <AntdCol>
          <AntdButton icon={<FileOutlined />} onClick={handleDownloadReport}>
            {translator("visiosnAndMission.universityOrInstitue.downloadReport")}
          </AntdButton>
        </AntdCol>
        <AntdCol>
          <AntdButton type="primary" onClick={handleCreateModal}>
            {translator("visiosnAndMission.universityOrInstitue.createButton")}
          </AntdButton>
        </AntdCol>
      </AntdRow>
      <AntdCollapse accordion>
        {data.map((item, index) => (
          <Panel
            header={
              <AntdRow justify="space-between" align="middle">
                <AntdCol>
                  <Text>{`${item.attributes.from_year} to ${item.attributes.to_year}`}</Text>
                </AntdCol>
                <AntdCol>
                  <UniversityActionPopOver item={item} />
                </AntdCol>
              </AntdRow>
            }
            key={index}
          >
            <AntdRow gutter={16}>
              <AntdCol span={16}>
                <Title level={5}>{translator("visiosnAndMission.universityOrInstitue.vision")}</Title>
                <Text>{item.attributes.vision}</Text>
              </AntdCol>
              <AntdCol span={8}>
                <Text color="green">
                  {translator("visiosnAndMission.universityOrInstitue.approvedBy")}:{item.attributes.vision_approved_in}
                </Text>
              </AntdCol>
            </AntdRow>
            <AntdRow gutter={16}>
              <AntdCol span={16}>
                <Title level={5}>{translator("visiosnAndMission.universityOrInstitue.mission")}</Title>
                {item.attributes.mission}
              </AntdCol>
              <AntdCol span={8}>
                <Text color="green">
                  {translator("visiosnAndMission.universityOrInstitue.approvedBy")}:
                  {item.attributes.mission_approved_in}
                </Text>
              </AntdCol>
            </AntdRow>
            <AntdRow gutter={16}>
              <AntdCol span={24}>
                <Title level={5}>{translator("visiosnAndMission.universityOrInstitue.mission_components")}</Title>
                <AntdList>
                  {item.attributes.mission_components.map((component, idx) => (
                    <AntdList key={idx}>{component.description}</AntdList>
                  ))}
                </AntdList>
              </AntdCol>
            </AntdRow>
          </Panel>
        ))}
      </AntdCollapse>
      {selectedAction === DOWNLOAD ? (
        <CustomModal
          title={translator("visiosnAndMission.universityOrInstitue.downloadModalTitle")}
          isOpen={isModalOpen}
          closable={false}
          footer={null}
          primaryButtonText={translator("modal.download")}
          cancelText={translator("employeeMasters.cancelButton")}
          handlePrimaryButtonClick={handleFormSubmit}
          handleOnCancel={handleOnCancel}
          isPrimaryButtonDisabled={!(formik.isValid && formik.dirty)}
          className="rs-org-modal rs-org-modal-md"
        >
          <DownloadReportModal
            formik={formik}
            selectedEducationalist={selectedEducationalist}
            selectedEducationalistLabel={selectedEducationalistLabel}
            concatenatedYears={concatenatedYears}
          />
        </CustomModal>
      ) : (
        <CustomModal
          title={translator("visiosnAndMission.universityOrInstitue.createModalTitle")}
          isOpen={isModalOpen}
          closable={false}
          footer={null}
          primaryButtonText={translator("employeeMasters.createButton")}
          cancelText={translator("employeeMasters.cancelButton")}
          handlePrimaryButtonClick={handleFormSubmit}
          handleOnCancel={handleOnCancel}
          isPrimaryButtonDisabled={!(formik.isValid && formik.dirty)}
          className="full-screen-modal"
        >
          <UniversityComponentModal
            formik={formik}
            fromYearList={fromYearList}
            toYearList={toYearList}
            components={components}
            handleAddComponent={handleAddComponent}
            handleRemoveComponent={handleRemoveComponent}
            handleComponentChange={handleComponentChange}
            handleEducationalistChange={handleEducationalistChange}
            selectedEducationalist={selectedEducationalist}
            selectedEducationalistLabel={selectedEducationalistLabel}
          />
        </CustomModal>
      )}
    </>
  );
};

export default UniverSityInstituteComponent;
