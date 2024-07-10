import React from "react";

import { AntdFlex, Typography } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";
import { humanizeText } from "@/utils/textUtils";

const { Text } = Typography;

interface IConfirmDeleteModal {
  value: string;
  type: string;
}

const ConfirmDeleteModal: React.FC<IConfirmDeleteModal> = ({ value, type }) => {
  return (
    <AntdFlex>
      <Text className="fs-4">
        {translator("deleteConfirmationModalMsg")} <Text strong>{humanizeText(value || "")} </Text>
        {type === "gender"
          ? translator("employeeMasters.gender.type")
          : type === "designation"
            ? translator("employeeMasters.designation.type")
            : type === "appointment"
              ? translator("employeeMasters.appointments.type")
              : ""}
        ?
      </Text>
    </AntdFlex>
  );
};

export default ConfirmDeleteModal;
