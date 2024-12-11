import React from "react";

import { AntdFlex, Typography } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

const { Text } = Typography;

interface ICustomConfirmDeleteModal {
  value: string;
}

const CustomConfirmDeleteModal: React.FC<ICustomConfirmDeleteModal> = ({ value }) => {
  return (
    <AntdFlex>
      <Text className="fs-4">
        {translator("deleteConfirmationModalMsg")} <Text strong>{value || ""}</Text>?
      </Text>
    </AntdFlex>
  );
};

export default CustomConfirmDeleteModal;
