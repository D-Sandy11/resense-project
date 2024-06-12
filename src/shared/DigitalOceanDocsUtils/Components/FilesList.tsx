import React, { useState } from "react";

import CustomModal from "@/shared/CustomModal";

import { AntdButton, AntdList, AntdPopver } from "@/core/AntdWrappers";
import { ArrowUpOutlined, DeleteOutlined, PaperClipOutlined } from "@/core/AntdIconsWrappers";
import translator from "@/i18n/translator";

interface IFileElement {
  uid: string;
  file_name: string;
  url: string;
  resoureable_id: string;
  resoureable_type: string;
}

interface IFilesListComponent {
  handleOnFileNameClick: (item: IFileElement) => void;
  filesListArray: IFileElement[];
  noOfDoc: number;
}

const FilesListComponent: React.FC<IFilesListComponent> = ({ filesListArray, noOfDoc }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const togglePopover = () => {
    setIsOpen(!isOpen);
  };

  // TODO: removing all console logs after proper testing
  console.log(filesListArray);

  // dummy data, will be removed after testing this component properly
  const filesListArray1: IFileElement[] = [
    {
      uid: "a",
      file_name: "file1",
      url: "https://images.pexels.com/photos/206359/pexels-photo-206359.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      resoureable_id: "1",
      resoureable_type: "erp_coordinator",
    },
    {
      uid: "b",
      file_name: "file2",
      url: "https://images.pexels.com/photos/206359/pexels-photo-206359.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      resoureable_id: "2",
      resoureable_type: "erp_coordinator",
    },
  ];

  const toggleDeleteModal = () => {
    setIsDeleteModalOpen(!isDeleteModalOpen);
  };

  const handleDeleteClick = (item: unknown) => {
    console.log("inside delete click", item);
    toggleDeleteModal();
  };

  const handleCancelClick = () => {
    setIsDeleteModalOpen(!isDeleteModalOpen);
  };

  const handleOnFileNameClick = () => {
    console.log("inside handleOnFileNameClick1");
  };

  const handleUploadClick = () => {
    console.log("inside handleUploadClick");
  };

  const popoverContent = () => {
    return (
      <>
        <AntdList
          size="small"
          bordered={false}
          dataSource={filesListArray1}
          renderItem={(item: IFileElement) => (
            <>
              <AntdList.Item>
                <AntdButton type="link" onClick={handleOnFileNameClick}>
                  {item.file_name}
                </AntdButton>
                <DeleteOutlined onClick={handleDeleteClick} />
              </AntdList.Item>
            </>
          )}
        />
        <AntdButton type="link" onClick={handleUploadClick}>
          <ArrowUpOutlined />
          {translator("documents.upload")}
        </AntdButton>
      </>
    );
  };

  return (
    <>
      {noOfDoc === 0 ? (
        <AntdButton type="link" onClick={handleUploadClick}>
          <ArrowUpOutlined />
          {translator("documents.upload")}
        </AntdButton>
      ) : (
        <AntdButton onClick={togglePopover}>
          <PaperClipOutlined />
          {noOfDoc}
          {noOfDoc === 1 ? translator("documents.file") : translator("documents.files")}
        </AntdButton>
      )}
      {isOpen && (
        <AntdPopver
          trigger="click"
          content={popoverContent}
          placement="bottomRight"
          open={isOpen}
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
          handlePrimaryButtonClick={toggleDeleteModal}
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
