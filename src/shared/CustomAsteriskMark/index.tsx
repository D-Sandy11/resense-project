import React from "react";

import { AntdFlex, AntdTooltip, Typography } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";
import { themeConfig } from "@/ThemeConfig";
import { InfoCircleOutlined } from "@/core/AntdIconsWrappers";

const { Text } = Typography;

interface ICustomAsteriskMark {
  value: string;
  hidden?: boolean;
  isTooltip?: boolean;
  toolipText?: string;
  textClassName?: string;
}

// Here value will be translator name for Text that you want to show like 'settings.bankaccounts.branch'
// for use reference you need to import this file and pass value like <CustomAsteriskMark value={contentTitle} />
// hidden : this prop is used when we have to hide some field and we have used this component to show label

const CustomAsteriskMark: React.FC<ICustomAsteriskMark> = ({
  value,
  hidden = false,
  isTooltip = false,
  toolipText,
  textClassName = "fs-3 form-label-text mb-0.5",
}) => {
  return (
    <AntdFlex gap={5}>
      <Text className={`${textClassName} ${hidden ? "d-none" : "d-block"}`}>
        {translator(value)}
        <Text className="fs-2" style={{ color: themeConfig.token.colorError }}>
          {""} *
        </Text>
      </Text>
      {isTooltip && (
        <AntdTooltip placement="right" title={toolipText}>
          <InfoCircleOutlined className="mb-0.5" style={{ color: themeConfig.token.secondaryGrey }} />
        </AntdTooltip>
      )}
    </AntdFlex>
  );
};

export default CustomAsteriskMark;
