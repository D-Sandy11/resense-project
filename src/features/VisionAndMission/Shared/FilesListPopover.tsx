/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useState } from "react";

import { Popover } from "antd";
import { DownloadOutlined, EyeOutlined, PaperClipOutlined } from "@/core/AntdIconsWrappers";
import { AntdButton, AntdFlex, AntdSpace, AntdTypography } from "@/core/AntdWrappers";

import { IDocument } from "../DepartmentLevel/department";

const { Text } = AntdTypography;

interface IFilesListPopover {
  filesListArray: any;
  item: any;
  handleDownloadFile: (filePath: string) => void;
  handleViewFileClick: (doc: string) => void;
}

const FilesListPopover: React.FC<IFilesListPopover> = ({
  filesListArray,
  item,
  handleDownloadFile,
  handleViewFileClick,
}) => {
  const [open, setOpen] = useState(false);

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);
  };

  return (
    <div>
      <Popover
        placement="topLeft"
        content={
          <AntdFlex vertical>
            {Object.entries(filesListArray)?.map(([f_uid, files]) => {
              const documents = files as IDocument[];

              return documents.map((fileUrl: IDocument) => {
                if (f_uid !== item?.attributes?.uid) return null;

                return (
                  <li key={fileUrl.attributes.url} className="pb-0.5">
                    <AntdSpace>
                      <Text
                        className="fs-3"
                        style={{ width: 200 }}
                        ellipsis={{ tooltip: `${fileUrl.attributes.file_name}` }}
                      >
                        {fileUrl.attributes.file_name}
                      </Text>
                      <AntdButton icon={<EyeOutlined />} onClick={() => handleViewFileClick(fileUrl.attributes.url)} />
                      <AntdButton
                        icon={<DownloadOutlined />}
                        onClick={() => handleDownloadFile(fileUrl.attributes.url)}
                      />
                    </AntdSpace>
                  </li>
                );
              });
            })}
          </AntdFlex>
        }
        trigger="click"
        open={open}
        onOpenChange={handleOpenChange}
      >
        <PaperClipOutlined />
      </Popover>
    </div>
  );
};

export default FilesListPopover;
