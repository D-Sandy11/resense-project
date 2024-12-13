/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useState } from "react";

import DepartmentComponentModal from "@/features/VisionAndMission/DepartmentLevel/components/DepartmentComponentModal";
import DepartmentActionPopOver from "@/features/VisionAndMission/DepartmentLevel/containers/ActionPopOverContainer";
import DownloadReportModal from "@/features/VisionAndMission/DepartmentLevel/components/DownloadReportModal";
import FilesListPopover from "../../Shared/FilesListPopover";

import {
  AntdButton,
  AntdCol,
  AntdCollapse,
  AntdFlex,
  AntdList,
  AntdRow,
  AntdSpace,
  AntdTypography,
} from "@/core/AntdWrappers";
import { DeleteOutlined, DownloadOutlined, EyeOutlined } from "@/core/AntdIconsWrappers";

import { RootState } from "@/redux/store";
import { useAppSelector } from "@/redux/reduxHooks";

import CustomModal from "@/shared/CustomModal";
import translator from "@/i18n/translator";

import { DOWNLOAD, UNIVERSITY } from "@/features/VisionAndMission/contants";
import {
  IDeaprtmentComponentProps,
  IDepartmentListProps,
  IEducationalProps,
  IDocument,
  IUploadedFile,
} from "@/features/VisionAndMission/DepartmentLevel/department";
import NewCustomDropdown from "@/shared/NewCustomDropDown";
import { Breadcrumb } from "antd";

const { Panel } = AntdCollapse;
const { Text, Title } = AntdTypography;

const DepartmentComponent: React.FC<IDeaprtmentComponentProps> = ({
  formik,
  data,
  fromYearList,
  toYearList,
  educationalist,
  isModalOpen,
  handleFormSubmit,
  handleOnCancel,
  components,
  departments,
  handleAddComponent,
  handleComponentChange,
  handleRemoveComponent,
  selectedEducationalist,
  selectedEducationalistLabel,
  handleEducationalistChange,
  handleEduUnitChange,
  selectedDepartmentLabel,
  handleDepartmentChange,
  selectedDepartmentValue,
  selectedAction,
  handleDownloadReport,
  handleCreateModal,
  concatenatedYears,
  handleDeleteFile,
  handleDownloadFile,
  handleViewFileClick,
  handleUploadFile,
  filesListArray,
  beforeUpload,
  onFileChange,
  canCreate,
  departmentList,
}) => {
  const {
    data: {
      attributes: { organisation_type },
    },
  } = useAppSelector((state: RootState) => state.login);

  const [isDeleteDocModalOpen, setIsDeleteDocModalOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState<any>();
  const handleCancelDocModalClick = () => {
    setIsDeleteDocModalOpen(!isDeleteDocModalOpen);
  };

  const toggleDeleteDocModal = () => {
    setIsDeleteDocModalOpen(!isDeleteDocModalOpen);
  };

  const onConfirmDocumentDeleteClick = () => {
    if (currentItem) {
      handleDeleteFile(currentItem?.attributes?.url, currentItem?.attributes?.uid);
      toggleDeleteDocModal();
    }
  };

  const shouldShowDeleteButton = false;

  const handleRemoveFile = (file: any) => {
    if (file.name) {
      formik.setFieldValue(
        "documents",
        formik.values.documents.filter((doc: IUploadedFile) => doc.uid != file.uid),
      );
    } else {
      setCurrentItem(file);
      toggleDeleteDocModal();
    }
  };

  return (
    <>
      <AntdFlex vertical className="flex-1 ovf-y px-0.5 py-0.25" gap={20}>
        <AntdFlex gap={11}>
          <Title level={5} className="fw-bold">
            {translator("visiosnAndMission.department.title")}
          </Title>
          <Breadcrumb
            className="ml-0.5 pt-0.25 fs-3"
            items={[
              {
                title: "Vision & Mission",
              },
              {
                title: <span className="text-primary">{translator("visiosnAndMission.department.departLevel")}</span>,
              },
            ]}
          />
        </AntdFlex>

        {organisation_type === UNIVERSITY ? (
          <AntdFlex className="rs-ord-add-card bg-light p-1">
            <AntdRow>
              <AntdCol span={12}>
                <NewCustomDropdown
                  title={translator("visiosnAndMission.universityOrInstitue.educationalUnit")}
                  mandatory
                  options={educationalist}
                  defaultValue={selectedEducationalist ? selectedEducationalist : educationalist[0]?.value}
                  onChange={(value, option) => handleEduUnitChange(value, option as IEducationalProps)}
                />
              </AntdCol>
              <AntdCol span={12}>
                <NewCustomDropdown
                  title={translator("visiosnAndMission.department.departments")}
                  mandatory
                  options={departments}
                  defaultValue={selectedDepartmentValue}
                  onChange={(value, option) => handleDepartmentChange(value, option as IDepartmentListProps)}
                />
              </AntdCol>
            </AntdRow>
          </AntdFlex>
        ) : (
          <AntdFlex className="rs-ord-add-card bg-light p-1">
            <AntdRow gutter={16}>
              <AntdCol span={12}>
                <NewCustomDropdown
                  title={translator("visiosnAndMission.department.departments")}
                  mandatory
                  options={departmentList}
                  defaultValue={selectedDepartmentValue}
                  onChange={(value, option) => handleDepartmentChange(value, option as IDepartmentListProps)}
                />
              </AntdCol>
            </AntdRow>
          </AntdFlex>
        )}
        <AntdFlex justify="end" gap={20}>
          <AntdButton
            className="rs-org-btn-grey px-0.5"
            icon={<DownloadOutlined />}
            type="link"
            onClick={handleDownloadReport}
          >
            <Text className="rs-org-btn-grey-text fs-3 fw-medium">
              {translator("visiosnAndMission.universityOrInstitue.downloadReport")}
            </Text>
          </AntdButton>

          {canCreate === true ? (
            <AntdButton type="primary" onClick={handleCreateModal}>
              {translator("visiosnAndMission.universityOrInstitue.createButton")}
            </AntdButton>
          ) : (
            <AntdButton type="primary" onClick={handleCreateModal} disabled>
              {translator("visiosnAndMission.universityOrInstitue.createButton")}
            </AntdButton>
          )}
        </AntdFlex>
        <AntdFlex vertical className="flex-1 ovf-y">
          <AntdCollapse accordion className="rs-org-collapse vission-mission-collapse">
            {data.map((item, index) => (
              <Panel
                header={
                  <AntdFlex className="rs-org-collapse-head" justify="space-between" align="middle" gap={20}>
                    <AntdSpace size={30} className="flex-1">
                      <Text className="rs-org-collapse-head-text fs-3 fw-medium">{`${item.attributes.from_year}`}</Text>
                      <Text className="rs-org-collapse-head-text fs-3 fw-medium">to</Text>
                      <Text className="rs-org-collapse-head-text fs-3 fw-medium">{`${item.attributes.to_year}`}</Text>
                    </AntdSpace>
                    <FilesListPopover
                      filesListArray={filesListArray}
                      item={item}
                      handleDownloadFile={handleDownloadFile}
                      handleViewFileClick={handleViewFileClick}
                    />
                    <DepartmentActionPopOver item={item} />
                  </AntdFlex>
                }
                key={index}
                style={{
                  marginTop: index != 0 ? "16px" : "", // Space before the first Panel
                }}
              >
                <AntdFlex vertical className="collapse-card-list">
                  <AntdFlex className="collapse-card-head" justify="space-between">
                    <Text className="fs-3 fw-bold">{translator("visiosnAndMission.universityOrInstitue.vision")}</Text>
                    <Text type="success" className="fs-3 fw-bold">
                      {translator("visiosnAndMission.universityOrInstitue.approvedBy")}:
                      {item.attributes.vision_approved_in}
                    </Text>
                  </AntdFlex>
                  <AntdFlex vertical className="collapse-card-body">
                    <Text className="fs-3">{item.attributes.vision}</Text>
                  </AntdFlex>
                </AntdFlex>
                <AntdFlex vertical className="collapse-card-list">
                  <AntdFlex className="collapse-card-head" justify="space-between">
                    <Text className="fs-3 fw-bold">{translator("visiosnAndMission.universityOrInstitue.mission")}</Text>
                    <Text type="success" className="fs-3 fw-bold">
                      {translator("visiosnAndMission.universityOrInstitue.approvedBy")}:
                      {item.attributes.mission_approved_in}
                    </Text>
                  </AntdFlex>
                  <AntdFlex vertical className="collapse-card-body">
                    <Text className="fs-3"> {item.attributes.mission}</Text>
                  </AntdFlex>
                </AntdFlex>
                <AntdFlex vertical className="collapse-card-list">
                  <AntdFlex className="collapse-card-head" justify="space-between">
                    <Text className="fs-3 fw-bold">
                      {translator("visiosnAndMission.universityOrInstitue.mission_components")}
                    </Text>
                  </AntdFlex>
                  <AntdFlex vertical className="collapse-card-body">
                    <AntdList>
                      {item.attributes.mission_components.map((component, idx) => (
                        <AntdList key={idx} className="fs-3">
                          {component.description}
                        </AntdList>
                      ))}
                    </AntdList>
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
                                {shouldShowDeleteButton && <DeleteOutlined onClick={() => handleRemoveFile(fileUrl)} />}
                              </AntdSpace>
                            </li>
                          );
                        });
                      })}
                    </ul>
                  </AntdFlex>
                </AntdFlex>
              </Panel>
            ))}
          </AntdCollapse>
        </AntdFlex>
        {isDeleteDocModalOpen && (
          <CustomModal
            title={translator("documents.deleteModalTitle")}
            isOpen={isDeleteDocModalOpen}
            closable={false}
            footer={null}
            width={700}
            primaryButtonText={translator("documents.delete")}
            cancelText={translator("documents.cancel")}
            handlePrimaryButtonClick={onConfirmDocumentDeleteClick}
            handleOnCancel={handleCancelDocModalClick}
            isDanger={true}
            className="rs-org-modal rs-org-modal-sm"
          >
            {translator("documents.deleteModalContent")}
          </CustomModal>
        )}
        {selectedAction === DOWNLOAD ? (
          <CustomModal
            title={translator("visiosnAndMission.department.downloadModalTitle")}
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
              selectedDepartmentLabel={selectedDepartmentLabel}
              selectedDepartmentValue={selectedDepartmentValue}
              concatenatedYears={concatenatedYears}
            />
          </CustomModal>
        ) : (
          <CustomModal
            title={translator("visiosnAndMission.department.createModalTitle")}
            isOpen={isModalOpen}
            closable={false}
            footer={null}
            primaryButtonText={translator("employeeMasters.createButton")}
            cancelText={translator("employeeMasters.cancelButton")}
            handlePrimaryButtonClick={handleFormSubmit}
            handleOnCancel={handleOnCancel}
            isPrimaryButtonDisabled={!(formik.isValid && formik.dirty && formik.values.documents.length > 0)}
            className="full-screen-modal"
          >
            <DepartmentComponentModal
              formik={formik}
              fromYearList={fromYearList}
              toYearList={toYearList}
              components={components}
              handleAddComponent={handleAddComponent}
              handleRemoveComponent={handleRemoveComponent}
              handleComponentChange={handleComponentChange}
              selectedEducationalist={selectedEducationalist}
              selectedEducationalistLabel={selectedEducationalistLabel}
              departments={departments}
              selectedDepartmentValue={selectedDepartmentValue}
              selectedDepartmentLabel={selectedDepartmentLabel}
              handleEducationalistChange={handleEducationalistChange}
              handleDeleteFile={handleDeleteFile}
              handleDownloadFile={handleDownloadFile}
              handleViewFileClick={handleViewFileClick}
              handleUploadFile={handleUploadFile}
              beforeUpload={beforeUpload}
              filesListArray={filesListArray}
              onFileChange={onFileChange}
            />
          </CustomModal>
        )}
      </AntdFlex>
    </>
  );
};

export default DepartmentComponent;
