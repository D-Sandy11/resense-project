import React from "react";

import { Typography } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";
import { themeConfig } from "@/ThemeConfig";

const { Text } = Typography;

interface ITextWithAsteriskMark {
  value: string;
}

const TextWithAsteriskMark: React.FC<ITextWithAsteriskMark> = ({ value }) => {
  return (
    <>
      <Text className="fs-4" style={{ color: themeConfig.token.colorText }}>
        {translator(value)}{" "}
        <Text className="fs-2" style={{ color: themeConfig.token.colorError }}>
          *
        </Text>
      </Text>
    </>
  );
};

export default TextWithAsteriskMark;
