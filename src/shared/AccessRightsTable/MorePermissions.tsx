import React, { useState } from "react";

import { AntdButton, AntdCheckbox, AntdList, AntdPopover, AntdSpace } from "@/core/AntdWrappers";
import { CloseOutlined } from "@/core/AntdIconsWrappers";

import translator from "@/i18n/translator";

const morePermissionsArray = ["More Permissions 1", "More Permissions 2", "More Permissions 3", "More Permissions 4"];

const MorePermissionsComponent: React.FC<{ morePermissionsDisabled?: boolean }> = ({ morePermissionsDisabled }) => {
  const [isPopOverListOpen, setIsPopOverListOpen] = useState(false);

  const handleMorePermissionsClick = () => {
    setIsPopOverListOpen(true);
  };

  const handleClose = () => {
    setIsPopOverListOpen(false); // Close popover on cross icon click
  };

  const morePermissionsList = () => {
    return (
      <>
        <AntdList
          size="small"
          bordered={false}
          dataSource={morePermissionsArray}
          renderItem={(item, index) => (
            <AntdList.Item>
              <AntdSpace style={{ width: "100%", justifyContent: "space-between" }}>
                <div>
                  <AntdCheckbox className="pr-1" />
                  {item}
                </div>
                {/* Show Close Icon only on the first item */}
                {index === 0 && <CloseOutlined onClick={handleClose} className="pl-3" style={{ cursor: "pointer" }} />}
              </AntdSpace>
            </AntdList.Item>
          )}
        />
      </>
    );
  };

  console.log(morePermissionsDisabled);

  return (
    <>
      <AntdPopover trigger="click" content={morePermissionsList} placement="bottomRight" open={isPopOverListOpen}>
        <AntdButton
          type="link"
          onClick={handleMorePermissionsClick}
          // TODO: enable when will get more permissions flag
          // disabled={morePermissionsDisabled}
        >
          {translator("accessTightsTable.morePermissions")}
        </AntdButton>
      </AntdPopover>
    </>
  );
};

export default MorePermissionsComponent;
