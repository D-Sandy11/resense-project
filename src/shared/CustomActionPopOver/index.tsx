import React from "react";

import { AntdPopver } from "@/core/AntdWrappers";
import { MoreOutlined } from "@/core/AntdIconsWrappers";

interface IActionPopoverComponent {
  popoverContent: () => JSX.Element;
  isOpen: boolean;
  togglePopoverOpen: () => void;
}

const CustomActionPopOver: React.FC<IActionPopoverComponent> = ({ popoverContent, isOpen, togglePopoverOpen }) => {
  return (
    <AntdPopver content={popoverContent} placement="bottomRight" open={isOpen} onOpenChange={togglePopoverOpen}>
      <MoreOutlined />
    </AntdPopver>
  );
};

export default CustomActionPopOver;
