/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useEffect, useState } from "react";

import {
  AntdForm,
  AntdInput,
  AntdButton,
  AntdRow,
  AntdCol,
  AntdSelect,
  AntdTypography,
  AntdUpload,
  AntdFlex,
  AntdDivider,
  AntdCard,
} from "@/core/AntdWrappers";
import { DeleteOutlined, EyeOutlined, InboxOutlined, PlusOutlined, PaperClipOutlined } from "@/core/AntdIconsWrappers";

import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import translator from "@/i18n/translator";

import { ACCEPTED_FILE_TYPES } from "@/utils/constants/fileTypeConstants";

import { EDIT, UNIVERSITY } from "@/features/VisionAndMission/contants";
import { IUniversityComponentProps } from "@/features/VisionAndMission/UniversityInstituteLevel/univerisity";
import { IUploadedFile } from "@/features/VisionAndMission/DepartmentLevel/department";
import CustomModal from "@/shared/CustomModal";

const { Text } = AntdTypography;

const UniversityComponentModal: React.FC<IUniversityComponentProps> = ({
  formik,
  components,
  fromYearList,
  toYearList,
  handleAddComponent,
  handleComponentChange,
  handleRemoveComponent,
  selectedEducationalist,
  selectedEducationalistLabel,
  beforeUpload,
  handleDeleteFile,
  handleViewFileClick,
  onFileChange,
  selectedAction,
}) => {
  const { Dragger } = AntdUpload;

  const {
    data: {
      attributes: { organisation_type },
    },
  } = useAppSelector((state: RootState) => state.login);

  useEffect(() => {
    if (selectedEducationalist) {
      formik.setFieldValue("edu_unit_uid", selectedEducationalist);
    }
  }, [selectedEducationalist]);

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

  const handleRemoveFile = (file: IUploadedFile) => {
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

  const customItemRender = () => {
    return (
      <>
        {formik.values.documents?.map((file: any) => {
          return (
            <AntdFlex
              className="rs-upload-list ant-upload-list-item ant-upload-list-item-done p-0.5"
              align="middle"
              gap="middle"
              key={file.name ? file.name : file?.attributes?.file_name}
            >
              <AntdFlex className="flex-1">
                <AntdFlex align="middle" gap="small">
                  <PaperClipOutlined style={{ marginRight: 8 }} />
                  <Text>{file.name ? file.name : file?.attributes?.file_name}</Text>
                </AntdFlex>
              </AntdFlex>
              <AntdFlex>
                <AntdFlex align="middle" gap="small">
                  {!file.name && <EyeOutlined onClick={() => handleViewFileClick(file)} />}
                  <DeleteOutlined onClick={() => handleRemoveFile(file)} />
                </AntdFlex>
              </AntdFlex>
            </AntdFlex>
          );
        })}
      </>
    );
  };

  return (
    <>
      <AntdForm layout="vertical">
        {organisation_type === UNIVERSITY && (
          <>
            <AntdFlex vertical gap={22}>
              <Text className="fs-5 fw-medium">
                {translator("visiosnAndMission.universityOrInstitue.primaryInformation")}
              </Text>
              <AntdRow gutter={16} className="px-0.5">
                <AntdCol span={8}>
                  <AntdForm.Item
                    label={translator("visiosnAndMission.universityOrInstitue.educationalUnit")}
                    required
                    validateStatus={formik.touched.edu_unit_uid && formik.errors.edu_unit_uid ? "error" : ""}
                    help={
                      formik.touched.edu_unit_uid && formik.errors.edu_unit_uid
                        ? translator(formik.errors.edu_unit_uid)
                        : ""
                    }
                  >
                    <AntdInput name="edu_unit_uid" type="hidden" value={selectedEducationalist} />
                    <Text>{selectedEducationalistLabel}</Text>
                  </AntdForm.Item>
                </AntdCol>
              </AntdRow>
            </AntdFlex>
          </>
        )}
        <AntdFlex vertical gap={22} className="pt-1">
          <Text className="fs-5 fw-medium">
            {translator("visiosnAndMission.universityOrInstitue.additionalInformation")}
          </Text>
          {selectedAction !== EDIT ? (
            <AntdRow gutter={16} className="px-0.5">
              <AntdCol span={4}>
                <AntdForm.Item
                  label={translator("visiosnAndMission.universityOrInstitue.fromYear")}
                  required
                  validateStatus={formik.touched.from_year && formik.errors.from_year ? "error" : ""}
                  help={formik.touched.from_year && formik.errors.from_year ? translator(formik.errors.from_year) : ""}
                >
                  <AntdSelect
                    placeholder={translator("visiosnAndMission.universityOrInstitue.selectFromYear")}
                    onChange={(value) => formik.setFieldValue("from_year", value)}
                    onBlur={formik.handleBlur}
                    value={formik.values.from_year || undefined}
                    options={fromYearList?.map((year) => ({
                      value: year.value,
                      label: year.label,
                    }))}
                  />
                </AntdForm.Item>
              </AntdCol>
              <AntdCol span={4}>
                <AntdForm.Item
                  label={translator("visiosnAndMission.universityOrInstitue.toYear")}
                  required
                  validateStatus={formik.touched.to_year && formik.errors.to_year ? "error" : ""}
                  help={formik.touched.to_year && formik.errors.to_year ? translator(formik.errors.to_year) : ""}
                >
                  <AntdSelect
                    placeholder={translator("visiosnAndMission.universityOrInstitue.selectToYear")}
                    onChange={(value) => formik.setFieldValue("to_year", value)}
                    onBlur={formik.handleBlur}
                    value={formik.values.to_year || undefined}
                    options={toYearList?.map((year) => ({
                      value: year.value,
                      label: year.label,
                    }))}
                  />
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          ) : (
            <AntdRow gutter={16} className="px-0.5">
              <AntdCol span={4}>
                <AntdForm.Item
                  label={translator("visiosnAndMission.universityOrInstitue.fromYear")}
                  required
                  validateStatus={formik.touched.from_year && formik.errors.from_year ? "error" : ""}
                  help={formik.touched.from_year && formik.errors.from_year ? translator(formik.errors.from_year) : ""}
                >
                  {/* <AntdSelect
                    placeholder={translator("visiosnAndMission.universityOrInstitue.selectFromYear")}
                    onChange={(value) => formik.setFieldValue("from_year", value)}
                    onBlur={formik.handleBlur}
                    value={formik.values.from_year}
                    options={fromYearList?.map((year) => ({ value: year.value, label: year.label }))}
                    disabled
                  /> */}
                  <Text>{formik.values.from_year}</Text>
                </AntdForm.Item>
              </AntdCol>
              <AntdCol span={4}>
                <AntdForm.Item
                  label={translator("visiosnAndMission.universityOrInstitue.toYear")}
                  required
                  validateStatus={formik.touched.to_year && formik.errors.to_year ? "error" : ""}
                  help={formik.touched.to_year && formik.errors.to_year ? translator(formik.errors.to_year) : ""}
                >
                  {/* <AntdSelect
                    placeholder={translator("visiosnAndMission.universityOrInstitue.selectToYear")}
                    onChange={(value) => formik.setFieldValue("to_year", value)}
                    onBlur={formik.handleBlur}
                    value={formik.values.to_year}
                    options={toYearList?.map((year) => ({ value: year.value, label: year.label }))}
                    disabled
                  /> */}
                  <Text>{formik.values.to_year}</Text>
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          )}
        </AntdFlex>
        <AntdDivider className="m-0" />
        <AntdFlex vertical gap={20} className="pt-1">
          <Text className="p-0.25 fs-5 fw-medium">{translator("visiosnAndMission.universityOrInstitue.vision")}</Text>
          <AntdFlex vertical className="px-0.5">
            <AntdRow gutter={152} className="px-0.5">
              <AntdCol span={16}>
                <AntdForm.Item
                  label={translator("visiosnAndMission.universityOrInstitue.vision")}
                  required
                  validateStatus={formik.touched.vision && formik.errors.vision ? "error" : ""}
                  help={formik.touched.vision && formik.errors.vision ? translator(formik.errors.vision) : ""}
                >
                  <AntdInput.TextArea
                    name="vision"
                    rows={4}
                    placeholder={translator("visiosnAndMission.universityOrInstitue.enterVision")}
                    maxLength={500}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.vision}
                  />
                </AntdForm.Item>
              </AntdCol>
              <AntdCol span={8}>
                <AntdForm.Item
                  label={translator("visiosnAndMission.universityOrInstitue.approvedBy")}
                  validateStatus={formik.touched.vision_approved_in && formik.errors.vision_approved_in ? "error" : ""}
                  help={
                    formik.touched.vision_approved_in && formik.errors.vision_approved_in
                      ? translator(formik.errors.vision_approved_in)
                      : ""
                  }
                >
                  <AntdInput
                    name="vision_approved_in"
                    placeholder={translator("visiosnAndMission.universityOrInstitue.enterApprovedBy")}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.vision_approved_in}
                  />
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          </AntdFlex>
        </AntdFlex>
        <AntdFlex vertical gap={22} className="pt-1">
          <Text className="p-0.25 fs-5 fw-medium">{translator("visiosnAndMission.universityOrInstitue.mission")}</Text>
          <AntdRow gutter={152} className="px-0.5 pb-0.5">
            <AntdCol span={16}>
              <AntdForm.Item
                label={translator("visiosnAndMission.universityOrInstitue.mission")}
                required
                validateStatus={formik.touched.mission && formik.errors.mission ? "error" : ""}
                help={formik.touched.mission && formik.errors.mission ? translator(formik.errors.mission) : ""}
              >
                <AntdInput.TextArea
                  name="mission"
                  rows={4}
                  placeholder={translator("visiosnAndMission.universityOrInstitue.enterMission")}
                  maxLength={800}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.mission}
                />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={8}>
              <AntdForm.Item
                label={translator("visiosnAndMission.universityOrInstitue.approvedBy")}
                validateStatus={formik.touched.mission_approved_in && formik.errors.mission_approved_in ? "error" : ""}
                help={
                  formik.touched.mission_approved_in && formik.errors.mission_approved_in
                    ? translator(formik.errors.mission_approved_in)
                    : ""
                }
              >
                <AntdInput
                  name="mission_approved_in"
                  placeholder={translator("visiosnAndMission.universityOrInstitue.enterApprovedBy")}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.mission_approved_in}
                />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
        </AntdFlex>
        <AntdFlex vertical gap={22} className="pt-1">
          <Text className="p-0.25 fs-5 fw-medium">
            {translator("visiosnAndMission.universityOrInstitue.mission_components")}
          </Text>
          <AntdFlex vertical gap={22}>
            <AntdRow gutter={152} className="px-0.5 pb-0.5">
              <AntdCol span={16}>
                <AntdCard
                  className="rs-ord-add-card"
                  title={translator("visiosnAndMission.universityOrInstitue.mission_components")}
                >
                  <AntdFlex vertical>
                    {components.map((component, index) => (
                      <AntdFlex gap={60} key={component.uid} className="rs-ord-add-card-list px-1 py-0.75">
                        <AntdFlex gap={12} className="wp100 flex-1">
                          <AntdFlex className="fs-5 fw-medium mt-0.25">M{component.label}</AntdFlex>
                          <AntdForm.Item
                            className="wp100 mb-0"
                            validateStatus={
                              formik.touched.mission_components?.[index]?.description &&
                              formik.errors.mission_components?.[index]?.description
                                ? "error"
                                : ""
                            }
                            help={
                              formik.touched.mission_components?.[index]?.description &&
                              formik.errors.mission_components?.[index]?.description
                                ? translator(formik.errors.mission_components[index].description)
                                : ""
                            }
                          >
                            <AntdInput
                              placeholder={translator("visiosnAndMission.universityOrInstitue.enterMissionComponents")}
                              name={`mission_components[${index}].description`}
                              value={formik.values.mission_components[index]?.description}
                              onChange={(e) => handleComponentChange(component.label, e)}
                              onBlur={formik.handleBlur}
                              maxLength={100}
                            />
                          </AntdForm.Item>
                        </AntdFlex>
                        {components.length > 1 && (
                          <AntdButton
                            icon={<DeleteOutlined />}
                            onClick={() => handleRemoveComponent(component.label)}
                            disabled={component.is_removable}
                            type="text"
                            className="p-0.5"
                          />
                        )}
                      </AntdFlex>
                    ))}
                  </AntdFlex>
                  <AntdFlex className="rs-ord-add-card-footer px-1 py-0.25">
                    <AntdButton
                      type="primary"
                      className="footer-action-btn mr-0.5 text-light"
                      icon={<PlusOutlined />}
                      onClick={handleAddComponent}
                    />
                    <AntdTypography.Text className="fs-3 footer-text">Add</AntdTypography.Text>
                  </AntdFlex>
                </AntdCard>
              </AntdCol>
            </AntdRow>
          </AntdFlex>
        </AntdFlex>
        <AntdDivider />
        <AntdFlex vertical className="px-0.5">
          <AntdRow className="px-0.5">
            <Text>{translator("visiosnAndMission.universityOrInstitue.documentForReference")}</Text>
          </AntdRow>
          <AntdFlex vertical className="px-0.5">
            <AntdRow className="px-0.5">
              <AntdForm.Item
                label={translator("erpCoordinator.documents")}
                required
                validateStatus={formik.touched.documents && formik.errors.documents ? "error" : ""}
                help={formik.touched.documents && formik.errors.documents ? translator(formik.errors.documents) : ""}
              >
                <Dragger
                  beforeUpload={beforeUpload}
                  accept={ACCEPTED_FILE_TYPES}
                  onChange={onFileChange}
                  multiple
                  itemRender={() => null}
                >
                  <p className="ant-upload-drag-icon">
                    <InboxOutlined />
                  </p>
                  <p className="ant-upload-text">{translator("erpCoordinator.dragDocumentsMessage")}</p>
                </Dragger>
                <Text>{translator("visiosnAndMission.universityOrInstitue.maximunupload")}</Text>
              </AntdForm.Item>
            </AntdRow>
          </AntdFlex>
        </AntdFlex>
        <AntdRow>
          <AntdForm.Item>{customItemRender()}</AntdForm.Item>
        </AntdRow>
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
      </AntdForm>
    </>
  );
};

export default UniversityComponentModal;
