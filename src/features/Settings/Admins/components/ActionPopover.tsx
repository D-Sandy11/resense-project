import { useState } from "react";

import { AntdList, AntdPopver } from "@/core/AntdWrappers";
import { MoreOutlined } from "@/core/AntdIconsWrappers";

const ActionPopover = () => {
  const [isopen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isopen);

  const data = ["Edit", "Delete", "Active"];

  const handleOnClick = (item: string) => console.log(item);

  const popoverContent = () => {
    return (
      <AntdList
        size="small"
        bordered={false}
        dataSource={data}
        split={false}
        renderItem={(item) => <AntdList.Item onClick={() => handleOnClick(item)}>{item}</AntdList.Item>}
      />
    );
  };

  return (
    <AntdPopver
      content={popoverContent}
      trigger="click"
      placement="left"
      open={isopen}
      onOpenChange={togglePopoverOpen}
    >
      <MoreOutlined />
    </AntdPopver>
  );
};

export default ActionPopover;
