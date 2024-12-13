/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useState } from "react";

import UniversityComponentModal from "@/features/VisionAndMission/UniversityInstituteLevel/components/UniversityComponentModal";
import UniversityActionPopOver from "@/features/VisionAndMission/UniversityInstituteLevel/containers/ActionPopOverContainer";
import DownloadReportModal from "@/features/VisionAndMission/UniversityInstituteLevel/components/DownloadReportModal";
import FilesListPopover from "@/features/VisionAndMission/Shared/FilesListPopover";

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
import { DeleteOutlined, EyeOutlined, DownloadOutlined } from "@/core/AntdIconsWrappers";
import CustomModal from "@/shared/CustomModal";
import translator from "@/i18n/translator";
import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

import { DOWNLOAD } from "@/features/VisionAndMission/contants";
import {
  IDocument,
  ISelctListProps,
  IUniverSityInstituteComponentProps,
} from "@/features/VisionAndMission/UniversityInstituteLevel/univerisity";
import { UNIVERSITY } from "@/features/Settings/constants";
import { IUploadedFile } from "@/features/VisionAndMission/DepartmentLevel/department";
import NewCustomDropdown from "@/shared/NewCustomDropDown";

const { Panel } = AntdCollapse;
const { Text, Title } = AntdTypography;

import "./styles.scss";
import { Breadcrumb } from "antd";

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
  beforeUpload,
  handleUploadFile,
  handleDeleteFile,
  filesListArray,
  handleDownloadFile,
  handleViewFileClick,
  canCreate,
  onFileChange,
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
        {organisation_type === UNIVERSITY ? (
          <AntdFlex gap={11}>
            <Title level={5} className="fw-bold">
              {translator("visiosnAndMission.universityOrInstitue.title")}
            </Title>
            <Breadcrumb
              className="ml-0.5 pt-0.25 fs-3"
              items={[
                {
                  title: "Vision & Mission",
                },
                {
                  title: (
                    <span className="text-primary">
                      {" "}
                      {translator("visiosnAndMission.universityOrInstitue.univTitle")}
                    </span>
                  ),
                },
              ]}
            />
          </AntdFlex>
        ) : (
          <AntdFlex>
            <Title level={5} className="fw-bold">
              {translator("visiosnAndMission.universityOrInstitue.instituteTitle")}
            </Title>
            <Breadcrumb
              className="ml-0.5 pt-0.25 fs-3"
              items={[
                {
                  title: "Vision & Mission",
                },
                {
                  title: (
                    <span className="text-primary">
                      {translator("visiosnAndMission.universityOrInstitue.instTitle")}
                    </span>
                  ),
                },
              ]}
            />
          </AntdFlex>
        )}

        {organisation_type === UNIVERSITY && (
          <AntdFlex className="rs-ord-add-card bg-light p-1">
            <AntdRow>
              <AntdCol span={12}>
                <NewCustomDropdown
                  title={translator("visiosnAndMission.universityOrInstitue.educationalUnit")}
                  mandatory
                  options={educationalist}
                  defaultValue={selectedEducationalist ? selectedEducationalist : educationalist[0]?.value}
                  onChange={(value, option) => handleEducationalistChange(value, option as ISelctListProps)}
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
          <AntdCollapse accordion className="rs-org-collapse vission-mission-collapse flex-1 ovf-y">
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
                    <UniversityActionPopOver item={item} />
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
                    <Text type="success" className="fs-3 fw-bold text-secondary">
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
                    </AntdList>{" "}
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
            title={
              organisation_type === UNIVERSITY
                ? translator("visiosnAndMission.universityOrInstitue.downloadModalTitle")
                : translator("visiosnAndMission.universityOrInstitue.downloadInstituteModalTitle")
            }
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
            title={
              organisation_type === UNIVERSITY
                ? translator("visiosnAndMission.universityOrInstitue.createModalTitle")
                : translator("visiosnAndMission.universityOrInstitue.createInstituteTitle")
            }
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
              beforeUpload={beforeUpload}
              handleUploadFile={handleUploadFile}
              handleDeleteFile={handleDeleteFile}
              handleDownloadFile={handleDownloadFile}
              handleViewFileClick={handleViewFileClick}
              selectedAction={selectedAction}
              filesListArray={filesListArray}
              onFileChange={onFileChange}
            />
          </CustomModal>
        )}
      </AntdFlex>
    </>
  );
};

export default UniverSityInstituteComponent;
