/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useState } from "react";

import DepartmentComponentModal from "@/features/VisionAndMission/DepartmentLevel/components/DepartmentComponentModal";
import DepartmentActionPopOver from "@/features/VisionAndMission/DepartmentLevel/containers/ActionPopOverContainer";
import DownloadReportModal from "@/features/VisionAndMission/DepartmentLevel/components/DownloadReportModal";

import {
  AntdButton,
  AntdCol,
  AntdCollapse,
  AntdList,
  AntdRow,
  AntdSelect,
  AntdSpace,
  AntdTypography,
} from "@/core/AntdWrappers";
import { DeleteOutlined, DownloadOutlined, EyeOutlined, FileOutlined } from "@/core/AntdIconsWrappers";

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

const { Panel } = AntdCollapse;
const { Title } = AntdTypography;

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
      <AntdRow>
        <Title level={4}>{translator("visiosnAndMission.department.title")}</Title>
      </AntdRow>
      <AntdRow gutter={16}>
        {organisation_type === UNIVERSITY && (
          <AntdCol span={6}>
            <AntdSelect
              onChange={(value, option) => handleEduUnitChange(value, option as IEducationalProps)}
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
        )}
        <AntdCol span={6}>
          <AntdSelect
            onChange={(value, option) => handleDepartmentChange(value, option as IDepartmentListProps)}
            value={selectedDepartmentValue}
            options={departments?.map((dept) => ({
              value: dept.value,
              label: dept.label,
            }))}
            onBlur={formik.handleBlur}
            className="wp100"
            placeholder={translator("visiosnAndMission.department.selectDepartmentList")}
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
          {canCreate === true ? (
            <AntdButton type="primary" onClick={handleCreateModal}>
              {translator("visiosnAndMission.universityOrInstitue.createButton")}
            </AntdButton>
          ) : (
            <AntdButton type="primary" onClick={handleCreateModal} disabled>
              {translator("visiosnAndMission.universityOrInstitue.createButton")}
            </AntdButton>
          )}
        </AntdCol>
      </AntdRow>
      <AntdCollapse accordion>
        {data.map((item, index) => (
          <Panel
            header={
              <AntdRow justify="space-between" align="middle">
                <AntdCol>
                  <AntdTypography.Text>{`${item.attributes.from_year} to ${item.attributes.to_year}`}</AntdTypography.Text>
                </AntdCol>
                <AntdCol>
                  <DepartmentActionPopOver item={item} />
                </AntdCol>
              </AntdRow>
            }
            key={index}
          >
            <AntdRow gutter={16}>
              <AntdCol span={16}>
                <Title level={5}>{translator("visiosnAndMission.universityOrInstitue.vision")}</Title>
                <AntdTypography.Text>{item.attributes.vision}</AntdTypography.Text>
              </AntdCol>
              <AntdCol span={8}>
                <AntdTypography.Text color="green">
                  {translator("visiosnAndMission.universityOrInstitue.approvedBy")}:{item.attributes.vision_approved_in}
                </AntdTypography.Text>
              </AntdCol>
            </AntdRow>
            <AntdRow gutter={16}>
              <AntdCol span={16}>
                <Title level={5}>{translator("visiosnAndMission.universityOrInstitue.mission")}</Title>
                {item.attributes.mission}
              </AntdCol>
              <AntdCol span={8}>
                <AntdTypography.Text color="green">
                  {translator("visiosnAndMission.universityOrInstitue.approvedBy")}:
                  {item.attributes.mission_approved_in}
                </AntdTypography.Text>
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
                          <DeleteOutlined onClick={() => handleRemoveFile(fileUrl)} />
                        </AntdSpace>
                      </li>
                    );
                  });
                })}
              </ul>
            </AntdRow>
          </Panel>
        ))}
      </AntdCollapse>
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
          isPrimaryButtonDisabled={!(formik.isValid && formik.dirty)}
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
    </>
  );
};

export default DepartmentComponent;
