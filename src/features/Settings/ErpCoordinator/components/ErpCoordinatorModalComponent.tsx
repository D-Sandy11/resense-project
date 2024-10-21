/* eslint-disable @typescript-eslint/no-explicit-any */
// TODO: need many changes, only pushed for UI changes

import React, { useState } from "react";
import dayjs from "dayjs";

import { IErpCoordinatorComponent } from "../ErpCoordinator";
import DeleteErpCoordinatorModalComponent from "./DeleteErpCoordinatorModalComponent";

import { DeleteOutlined, EyeOutlined, InboxOutlined, PaperClipOutlined } from "@/core/AntdIconsWrappers";
import { useGetErpCoordinatorsUsersListQuery } from "../api";
import {
  AntdCol,
  AntdDatePicker,
  AntdFlex,
  AntdForm,
  AntdRow,
  AntdSelect,
  AntdTypography,
  AntdUpload,
} from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import CustomModal from "@/shared/CustomModal";

// import { coordinatorTypesList } from "../utils";

import { ACADEMIC } from "../constants";
import { STANDARD_DATE_FORMAT } from "@/utils/constants/dateConstants";
import { ADD, DELETE, EDIT } from "@/features/Settings/constants";
import { UploadedFile } from "../containers/ErpCoordinatorModal";

import "./style.scss";

const { Dragger } = AntdUpload;
const { Text } = AntdTypography;

const ErpCoordinatorModalComponent: React.FC<IErpCoordinatorComponent> = ({
  formik,
  erpCoordinatorType,
  selectedAction = ADD,
  onFileChange,
  beforeUpload,
  handleViewFileClick,
  handleDeleteFile,
  academicCordinatorType,
  erpCoordinatorsList,
}) => {
  // const { onFileChange } = useContext(FileListContext);

  const { touched, errors, values, setFieldValue } = formik;

  const { data: usersList } = useGetErpCoordinatorsUsersListQuery();

  // Filter employee_details array where erp coordinators will be filtered out
  const filteredEmployeeDetails = usersList?.data?.employee_details.filter((employee: any) => {
    return !erpCoordinatorsList?.data.some((record: any) => record.attributes.employee_uid === employee.value);
  });

  // const onDeleteConfirm = () => {
  //   // setConfirmDelete?.(!confirmDelete);
  //   setConfirmDelete?.(true);
  // };

  const [isDeleteDocModalOpen, setIsDeleteDocModalOpen] = useState(false);

  const handleCancelDocModalClick = () => {
    setIsDeleteDocModalOpen(!isDeleteDocModalOpen);
  };

  const toggleDeleteDocModal = () => {
    setIsDeleteDocModalOpen(!isDeleteDocModalOpen);
  };

  const [currentItem, setCurrentItem] = useState<any>();

  const onConfirmDocumentDeleteClick = () => {
    if (currentItem) {
      handleDeleteFile(currentItem?.attributes?.url, currentItem?.attributes?.uid);
      toggleDeleteDocModal();
    }
  };

  const handleRemoveFile = (file: UploadedFile) => {
    if (file.name) {
      setFieldValue(
        "documents",
        values.documents.filter((doc: UploadedFile) => doc.uid != file.uid),
      );
    } else {
      setCurrentItem(file);
      toggleDeleteDocModal();
    }
  };

  // const customItemRender = (originNode: any, file: any, fileList: any, actions: any) => {
  const customItemRender = () => {
    return (
      <>
        {values.documents?.map((file: any) => {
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

  // console.log("errors", errors);

  return (
    <>
      {selectedAction !== DELETE ? (
        <>
          <AntdForm layout="vertical">
            <AntdRow gutter={[32, 32]}>
              <AntdCol span={12}>
                <Text className="fs-3 form-label-text">
                  {translator("erpCoordinator.name")} <Text className="error-message">*</Text>
                </Text>
                <AntdForm.Item
                  validateStatus={touched.name && errors.name ? "error" : ""}
                  help={touched.name && errors.name ? translator(errors.name) : ""}
                >
                  <AntdSelect
                    showSearch
                    placeholder={translator("erpCoordinator.placeholder.name")}
                    disabled={selectedAction === EDIT}
                    value={values.name || undefined}
                    onChange={(value: { value: string; label: string }) => setFieldValue("name", value)}
                    // options={usersList?.data?.employee_details || []}
                    options={filteredEmployeeDetails || []}
                    filterOption={(input, option) => {
                      const label = option?.label as string;
                      return label.toLowerCase().includes(input.toLowerCase());
                    }}
                  />
                </AntdForm.Item>
              </AntdCol>
              <AntdCol span={12}>
                {erpCoordinatorType === ACADEMIC && (
                  <>
                    <Text className="fs-3 form-label-text">
                      {translator("erpCoordinator.academicCoordinatorType")} <Text className="error-message">*</Text>
                    </Text>
                    <AntdForm.Item
                      // required
                      validateStatus={touched.coordinatorType && errors.coordinatorType ? "error" : ""}
                      help={touched.coordinatorType && errors.coordinatorType ? translator(errors.coordinatorType) : ""}
                    >
                      <AntdSelect
                        showSearch
                        placeholder={translator("erpCoordinator.placeholder.coordinatorType")}
                        // optionFilterProp="children"
                        onChange={(value: { value: string; label: string }) => setFieldValue("coordinatorType", value)}
                        // options={coordinatorTypesList}
                        options={academicCordinatorType}
                      />
                    </AntdForm.Item>
                  </>
                )}
              </AntdCol>
            </AntdRow>

            <AntdRow gutter={[32, 32]}>
              <AntdCol span={12}>
                <Text className="fs-3 form-label-text">
                  {translator("erpCoordinator.from")} <Text className="error-message">*</Text>
                </Text>
                <AntdForm.Item
                  validateStatus={errors.from ? "error" : ""}
                  help={errors.from ? translator(errors.from) : ""}
                >
                  <AntdDatePicker
                    name="from"
                    format={STANDARD_DATE_FORMAT}
                    onChange={(date) => {
                      if (date && date.isValid()) {
                        setFieldValue("from", date.format("YYYY/MM/DD"));
                      }
                    }}
                    value={values.from ? dayjs(values.from) : null}
                  />
                </AntdForm.Item>
              </AntdCol>
              <AntdCol span={12}>
                <AntdForm.Item
                  label={translator("erpCoordinator.to")}
                  validateStatus={errors.to ? "error" : ""}
                  help={errors.to ? translator(errors.to) : ""}
                >
                  <AntdDatePicker
                    name="to"
                    format={STANDARD_DATE_FORMAT}
                    onChange={(date) => {
                      if (date && date.isValid()) {
                        setFieldValue("to", date.format("YYYY/MM/DD"));
                      }
                    }}
                    value={values.to ? dayjs(values.to) : null}
                    disabled={!values.from}
                  />
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
            <AntdForm.Item label={translator("erpCoordinator.documents")} className="rs-file-upload-wrapper">
              <Dragger
                name="documents"
                multiple
                onChange={onFileChange}
                beforeUpload={beforeUpload}
                accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png,"
                // fileList={
                //   values.documents
                //     ? values.documents.map((file: File) => ({
                //         uid: (file as any).uid,
                //         name: file.name,
                //         status: "done",
                //         originFileObj: file,
                //       }))
                //     : []
                // }
                // values.documents
                // ? values.documents.map((file: File) => {
                //     // file.attributes ?
                //     // ({
                //     //   uid: file?.attributes ? file?.attributes?.uid : file.uid, // Assuming name is unique for simplicity
                //     //   name: file?.attributes ? file?.attributes?.file_name : file.name,
                //     //   status: "done",
                //     //   originFileObj: file,
                //     // });
                //     ({
                //       uid: file.uid, // Assuming name is unique for simplicity
                //       name: file.name,
                //       status: "done",
                //       originFileObj: file,
                //     });
                //   })
                // : []
                // itemRender={customItemRender} // Add this line
                itemRender={() => null} // for not showing antd's custom renderer
              >
                {/* TODO: @sangeeta remove p tag and use some proper css to fix this */}
                <p className="ant-upload-drag-icon">
                  <InboxOutlined />
                </p>
                <Text className="ant-upload-text">{translator("erpCoordinator.dragDocumentsMessage")}</Text>
              </Dragger>
              <Text>{translator("erpCoordinator.maximunupload")}</Text>
            </AntdForm.Item>
            <>{customItemRender()}</>
          </AntdForm>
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
        </>
      ) : (
        <DeleteErpCoordinatorModalComponent
          values={values}
          erpCoordinatorType={erpCoordinatorType}
          handleViewFileClick={handleViewFileClick}
        />
      )}
    </>
  );
};

export default ErpCoordinatorModalComponent;
