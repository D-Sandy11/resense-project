import React from "react";

import { AntdFlex, Typography } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";
import { humanizeText } from "@/utils/textUtils";

const { Text } = Typography;

interface ICustomConfirmDeleteModal {
  value: string;
}

const CustomConfirmDeleteModal: React.FC<ICustomConfirmDeleteModal> = ({ value }) => {
  return (
    <AntdFlex>
      <Text type="secondary">
        {translator("settings.academicMasters.facultyOfStudy.deleteMsg")} {humanizeText(value || "")} ?
      </Text>
    </AntdFlex>
  );
};

export default CustomConfirmDeleteModal;
