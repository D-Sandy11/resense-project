import React, { useState } from "react";

import {
  AntdButton,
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
  handleDocumentsClick: (documentsListParentUid: string) => void;
  handleDownloadFile: (filePath: string) => void;
  handleUploadFile: (info: UploadChangeParam<UploadFile<File>>, erpCoordinatorUid: string) => void;
  handleDeleteFile: (filePath: string, documentUid: string) => void;
  filesListArray: IFileElement[];
  documentsListParentUid: string;
  noOfDoc: number;
}

const FilesListComponent: React.FC<IFilesListComponent> = ({
  handleDocumentsClick,
  handleDownloadFile,
  handleUploadFile,
  handleDeleteFile,
  documentsListParentUid,
  filesListArray,
  noOfDoc,
}) => {
  const [isPopOverListOpen, setIsPopOverListOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState<IFileElement>();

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
    toggleDeleteModal();

    if (currentItem) {
      const { attributes } = currentItem;

      handleDeleteFile(attributes?.url, attributes?.uid);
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

  const handleUploadFileChange = (info: UploadChangeParam<UploadFile<File>>) => {
    handleUploadFile(info, documentsListParentUid);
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
                {item.attributes.file_name}
              </AntdButton>
              <DeleteOutlined onClick={() => handleDeleteClick(item)} />
            </AntdList.Item>
          )}
        />

        <AntdUpload multiple onChange={handleUploadFileChange}>
          <AntdButton type="link">
            <ArrowUpOutlined />
            {translator("documents.upload")}
          </AntdButton>
        </AntdUpload>
      </>
    );
  };

  return (
    <>
      {noOfDoc === 0 ? (
        <>
          <AntdUpload multiple onChange={handleUploadFileChange} showUploadList={false}>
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
        ></AntdPopver>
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
        >
          {translator("documents.deleteModalContent")}
        </CustomModal>
      )}
    </>
  );
};

export default FilesListComponent;
