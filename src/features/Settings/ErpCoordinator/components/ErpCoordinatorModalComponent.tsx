// TODO: need many changes, only pushed for UI changes

import React from "react";
import dayjs from "dayjs";

import { useGetErpCoordinatorsUsersListQuery } from "../api";
import { DeleteOutlined, EyeOutlined, InboxOutlined, PaperClipOutlined } from "@/core/AntdIconsWrappers";

import {
  AntdCol,
  AntdDatePicker,
  AntdForm,
  AntdRow,
  AntdSelect,
  AntdTypography,
  AntdUpload,
  UploadChangeParam,
  UploadFile,
} from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

import { ACADEMIC } from "../constants";
import { STANDARD_DATE_FORMAT } from "@/utils/constants/dateConstants";
import { ADD, DELETE, EDIT } from "@/features/Settings/constants";
import DeleteErpCoordinatorModalComponent from "./DeleteErpCoordinatorModalComponent";
import { coordinatorTypesList } from "../utils";

const { Dragger } = AntdUpload;
const { Text } = AntdTypography;

const ErpCoordinatorModalComponent: React.FC<IErpCoordinatorComponent> = ({
  formik,
  erpCoordinatorType,
  selectedAction = ADD,
  onFileChange,
  beforeUpload,
  handleViewFileClick,
  handleRemoveFile,
}) => {
  const { touched, errors, values, handleBlur, setFieldValue } = formik;

  const { data: usersList } = useGetErpCoordinatorsUsersListQuery();

  // const onDeleteConfirm = () => {
  //   // setConfirmDelete?.(!confirmDelete);
  //   setConfirmDelete?.(true);
  // };

  const customItemRender = (originNode, file, fileList, actions) => {
    // <div className="ant-upload-list-item ant-upload-list-item-done">
    //   <span className="ant-upload-list-item-info">
    //     <span>{file.name}</span>
    //   </span>
    //   <span className="ant-upload-list-item-actions">
    //     <EyeOutlined onClick={() => handleViewFileClick(file)} style={{ marginRight: 8 }} />
    //     <DeleteOutlined onClick={() => handleRemoveFile(file)} />
    //   </span>
    // </div>
    // debugger;
    return (
      <AntdRow className="ant-upload-list-item ant-upload-list-item-done" align="middle">
        <AntdCol flex="auto">
          <AntdRow align="middle">
            <PaperClipOutlined style={{ marginRight: 8 }} />
            <Text>{file.name}</Text>
          </AntdRow>
        </AntdCol>
        <AntdCol>
          <AntdRow align="middle">
            {/* TODO: @sangeeta please add some space inbetween eye and delete icons */}
            <EyeOutlined onClick={() => handleViewFileClick(file)} />
            <DeleteOutlined onClick={() => handleRemoveFile(file, fileList, actions)} />
          </AntdRow>
        </AntdCol>
      </AntdRow>
    );
  };

  return (
    <>
      {selectedAction !== DELETE ? (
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
                  value={formik.values.name || undefined}
                  onChange={(value: { value: string; label: string }) => setFieldValue("name", value)}
                  options={usersList?.data?.employee_details || []}
                />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={12}>
              {erpCoordinatorType === ACADEMIC && (
                <AntdForm.Item
                  label={translator("erpCoordinator.academicCoordinatorType")} // star dyayacha
                  // required
                  validateStatus={touched.coordinatorType && errors.coordinatorType ? "error" : ""}
                  help={touched.coordinatorType && errors.coordinatorType ? translator(errors.coordinatorType) : ""}
                >
                  <AntdSelect
                    showSearch
                    placeholder={translator("erpCoordinator.placeholder.coordinatorType")}
                    // optionFilterProp="children"
                    onChange={(value: { value: string; label: string }) => setFieldValue("coordinatorType", value)}
                    options={coordinatorTypesList}
                  />
                </AntdForm.Item>
              )}
            </AntdCol>
          </AntdRow>

          <AntdRow gutter={[32, 32]}>
            <AntdCol span={12}>
              <Text className="fs-3 form-label-text">
                {translator("erpCoordinator.from")} <Text className="error-message">*</Text>
              </Text>
              <AntdForm.Item
                validateStatus={touched.from && errors.from ? "error" : ""}
                help={touched.from && errors.from ? translator(errors.from) : ""}
              >
                <AntdDatePicker
                  name="from"
                  format={STANDARD_DATE_FORMAT}
                  // onChange={(date: Dayjs | null) => {
                  onChange={(date, dateString: string | string[]) => {
                    if (date && date.isValid()) {
                      setFieldValue("from", date.format("YYYY/MM/DD"));
                    }
                  }}
                  onBlur={handleBlur}
                  value={values.from ? dayjs(values.from) : null}
                />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={12}>
              <AntdForm.Item
                label={translator("erpCoordinator.to")}
                validateStatus={touched.to && errors.to ? "error" : ""}
                help={touched.to && errors.to ? translator(errors.to) : ""}
              >
                <AntdDatePicker
                  name="to"
                  format={STANDARD_DATE_FORMAT}
                  onChange={(date, dateString: string | string[]) => {
                    if (date && date.isValid()) {
                      // const formattedDate = date.toDate();
                      setFieldValue("to", date.format("YYYY/MM/DD"));

                      // setFieldValue("to", date);
                    }
                  }}
                  onBlur={handleBlur}
                  value={values.to ? dayjs(values.to) : null}
                />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
          {/* TODO: upload cha status check karaycha uploading error done ani magch file select cha function call karaycha */}
          <AntdForm.Item label={translator("erpCoordinator.documents")}>
            <Dragger
              name="documents"
              multiple
              onChange={onFileChange}
              beforeUpload={beforeUpload}
              accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png,"
              fileList={
                values.documents
                  ? values.documents.map((file: File) => ({
                      uid: (file as any).uid, // TODO: need to give proper type instead of any
                      name: file.name,
                      status: "done",
                      originFileObj: file,
                    }))
                  : []

                // values.documents
                // ? values.documents.map((file: File) => {
                //     debugger;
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
              }
              itemRender={customItemRender} // Add this line
            >
              {/* TODO: @sangeeta remove p tag and use some proper css to fix this */}
              <p className="ant-upload-drag-icon">
                <InboxOutlined />
              </p>
              <p className="ant-upload-text">{translator("erpCoordinator.dragDocumentsMessage")}</p>
            </Dragger>
          </AntdForm.Item>
        </AntdForm>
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
