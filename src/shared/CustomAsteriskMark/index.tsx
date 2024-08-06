import React from "react";

import { Typography } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";
import { themeConfig } from "@/ThemeConfig";

const { Text } = Typography;

interface ICustomAsteriskMark {
  value: string;
  hidden?: boolean;
}

// Here value will be translator name for Text that you want to show like 'settings.bankaccounts.branch'
// for use reference you need to import this file and pass value like <CustomAsteriskMark value={contentTitle} />
// hidden : this prop is used when we have to hide some field and we have used this component to show label

const CustomAsteriskMark: React.FC<ICustomAsteriskMark> = ({ value, hidden = false }) => {
  return (
    <>
      <Text className={`fs-3 form-label-text ${hidden ? "d-none" : "d-block"}  mb-0.5`}>
        {translator(value)}
        <Text className="fs-2" style={{ color: themeConfig.token.colorError }}>
          {""} *
        </Text>
      </Text>
    </>
  );
};

export default CustomAsteriskMark;
