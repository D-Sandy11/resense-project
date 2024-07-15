import React from "react";

import { AntdFlex, Typography } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";
import { humanizeText } from "@/utils/textUtils";

import { APPOINTMENT, DESIGNATION_TYPE, GENDER } from "@/features/Employees/EmployeesSettings/constants";
import { IConfirmDeleteModal } from "@/features/Employees/EmployeesSettings/Masters/employee_masters";

const { Text } = Typography;

const ConfirmDeleteModal: React.FC<IConfirmDeleteModal> = ({ value, type }) => {
  return (
    <AntdFlex>
      <Text className="fs-4">
        {translator("deleteConfirmationModalMsg")} <Text strong>{humanizeText(value || "")} </Text>
        {type === GENDER
          ? translator("employeeMasters.gender.type")
          : type === DESIGNATION_TYPE
            ? translator("employeeMasters.designation.type")
            : type === APPOINTMENT
              ? translator("employeeMasters.appointments.type")
              : ""}
        ?
      </Text>
    </AntdFlex>
  );
};

export default ConfirmDeleteModal;
