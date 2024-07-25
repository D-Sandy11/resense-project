/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useContext, useState } from "react";
import { useDispatch } from "react-redux";

import {
  AntdButton,
  AntdDivider,
  AntdFlex,
  AntdList,
  AntdPopver,
  AntdTypography,
  AntdUpload,
  UploadChangeParam,
  UploadFile,
} from "@/core/AntdWrappers";
import { ArrowUpOutlined, DeleteOutlined, PaperClipOutlined } from "@/core/AntdIconsWrappers";
import CustomModal from "@/shared/CustomModal";

import translator from "@/i18n/translator";
import { FileListContext } from "@/features/Settings/ErpCoordinator/containers/ErpCoordinatorListing";
import { setNotification } from "@/shared/Notification/slice";

import { SUCCESS, ZERO } from "@/utils/constants/appConstants";

import "./style.scss";

const { Text } = AntdTypography;

export interface IFileElement {
  attributes: {
    uid: string;
    file_name: string;
    url: string;
    resoureable_id: string;
    resoureable_type: string;
  };
}

interface IFilesListComponent {
  documentsListParentUid: string;
  noOfDoc: number;
}

const FilesListComponent: React.FC<IFilesListComponent> = ({ documentsListParentUid, noOfDoc }) => {
  const { filesListArray, handleDocumentsClick, handleDownloadFile, handleUploadFile, handleDeleteFile } =
    useContext(FileListContext);

  const [isPopOverListOpen, setIsPopOverListOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState<IFileElement>();

  const [docList, setDocList] = useState<any>([]);

  const togglePopover = () => {
    setIsPopOverListOpen(!isPopOverListOpen);
  };

  const onDocumentsListClick = () => {
    togglePopover();
    handleDocumentsClick(documentsListParentUid);
  };

  const toggleDeleteModal = () => {
    setIsDeleteModalOpen(!isDeleteModalOpen);
  };

  const onConfirmDocumentDeleteClick = () => {
    if (currentItem) {
      const { attributes } = currentItem;

      handleDeleteFile(attributes?.url, attributes?.uid);
      toggleDeleteModal();
    }
  };

  const handleDeleteClick = (item: IFileElement) => {
    setCurrentItem(item);
    toggleDeleteModal();
  };

  const handleCancelClick = () => {
    setIsDeleteModalOpen(!isDeleteModalOpen);
  };

  const handleOnFileClick = (item: IFileElement) => {
    handleDownloadFile(item?.attributes?.url);
  };

  // TODO: Getting called 3 times because of and file upload status
  const handleUploadFileChange = (info: UploadChangeParam<UploadFile<File>>) => {
    console.log(info.fileList);
    setDocList(info.fileList);
    // handleUploadFile(info, documentsListParentUid);
    handleUploadFileChange(info);
  };

  // maximum file size in MB
  const maxSizeMB = 5;
  const maxSizeBytes = maxSizeMB * 1024 * 1024;

  const dispatch = useDispatch();

  const beforeUpload = (file: any) => {
    if (file.size > maxSizeBytes) {
      dispatch(
        setNotification({
          type: SUCCESS,
          message: `${file.name} ${translator("erpCoordinator.beforeUploadMsg")} ${maxSizeMB} MB.`,
        }),
      );
      return AntdUpload.LIST_IGNORE; // This will prevent the file from being added to the list
    }
    handleUploadFile(file, documentsListParentUid);
    return false; // returned false to prevent antd uploads default behavior of uploading file on action prop
  };

  const popoverContent = () => {
    return (
      <>
        <AntdList
          size="small"
          bordered={false}
          dataSource={filesListArray}
          renderItem={(item: IFileElement) => (
            <AntdList.Item>
              <AntdButton type="link" onClick={() => handleOnFileClick(item)} className="p-0">
                <PaperClipOutlined className="fs-6" />
                {item.attributes.file_name}
              </AntdButton>
              <DeleteOutlined onClick={() => handleDeleteClick(item)} className="ml-1" />
            </AntdList.Item>
          )}
        />

        <AntdDivider />
        <AntdFlex gap="middle">
          <AntdUpload
            multiple
            // onChange={handleUploadFileChange}
            // customRequest={handleUploadFileChange1}
            fileList={
              docList
                ? docList.map((file: File) => ({
                    uid: (file as any).uid, // TODO: need to give proper type instead of any
                    name: file.name,
                    status: "done",
                    originFileObj: file,
                  }))
                : []
            }
            beforeUpload={beforeUpload}
          >
            <AntdButton type="primary" className="wp-100">
              <ArrowUpOutlined />
              {translator("documents.upload")}
            </AntdButton>
          </AntdUpload>
          <AntdButton onClick={togglePopover}>{translator("modal.cancelButtonText")}</AntdButton>
        </AntdFlex>
      </>
    );
  };

  return (
    <>
      {noOfDoc === ZERO ? (
        <>
          <AntdUpload multiple showUploadList={false} beforeUpload={beforeUpload}>
            <AntdButton type="link" className="p-0">
              <ArrowUpOutlined />
              {translator("documents.upload")}
            </AntdButton>
          </AntdUpload>
        </>
      ) : (
        <AntdButton onClick={onDocumentsListClick} type="link" className="rs-org-link-dropdown p-0">
          <AntdFlex gap={6}>
            <PaperClipOutlined className="fs-6" />
            <AntdFlex gap={4} className="rs-org-link-dropdown-item">
              <Text className="fs-4">{noOfDoc}</Text>
              <Text className="fs-4">
                {noOfDoc === 1 ? translator("documents.file") : translator("documents.files")}
              </Text>
            </AntdFlex>
          </AntdFlex>
        </AntdButton>
      )}

      {isPopOverListOpen && (
        <AntdPopver
          trigger="click"
          content={popoverContent}
          placement="bottomRight"
          open={isPopOverListOpen}
          onOpenChange={togglePopover}
          className="erp-doc-popover"
        />
      )}

      {isDeleteModalOpen && (
        <CustomModal
          title={translator("documents.deleteModalTitle")}
          isOpen={isDeleteModalOpen}
          closable={false}
          footer={null}
          width={700}
          primaryButtonText={translator("documents.delete")}
          cancelText={translator("documents.cancel")}
          handlePrimaryButtonClick={onConfirmDocumentDeleteClick}
          handleOnCancel={handleCancelClick}
          isDanger={true}
          className="rs-org-modal rs-org-modal-sm"
        >
          {translator("documents.deleteModalContent")}
        </CustomModal>
      )}
    </>
  );
};

export default FilesListComponent;
