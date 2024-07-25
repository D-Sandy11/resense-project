import React from "react";

import { AntdCol, AntdFlex, AntdForm, AntdInput, AntdRadio, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

import {
  numberPreferenceInitialValues,
  numberPreferenceValidationSchema,
} from "@/features/Employees/EmployeesRecords/utils";

import { IEmployeeNumberPreferenceModalBody } from "@/features/Employees/EmployeesRecords/employeeRecord";
import { AUTO, MANUAL } from "@/features/Employees/EmployeesRecords/constants";

const { Title } = AntdTypography;
const { Item } = AntdForm;

const EmployeeNumberModalBody: React.FC<IEmployeeNumberPreferenceModalBody> = ({
  form,
  handleOnSubmit,
  handleRadioChange,
  radioValue,
}) => {
  return (
    <AntdForm form={form} initialValues={numberPreferenceInitialValues} layout="vertical" onFinish={handleOnSubmit}>
      <AntdFlex vertical={true} gap={"middle"}>
        <Title level={5}>{translator("employee.employeeRecord.modal.preferenceTitle")}</Title>

        <AntdRadio.Group onChange={handleRadioChange} value={radioValue}>
          <AntdFlex vertical={true} gap={"middle"}>
            <AntdRadio value={AUTO}>{translator("employee.employeeRecord.modal.autoGenerateText")}</AntdRadio>
            {radioValue === AUTO && (
              <AntdRow gutter={50}>
                <AntdCol span={12}>
                  <Item
                    required
                    name="prefix"
                    label={translator("employee.employeeRecord.modal.prefixField")}
                    rules={numberPreferenceValidationSchema.prefix}
                  >
                    <AntdInput placeholder={translator("employee.employeeRecord.modal.prefixPlaceholder")} />
                  </Item>
                </AntdCol>
                <AntdCol span={12}>
                  <Item
                    required
                    name="next_number"
                    label={translator("employee.employeeRecord.modal.nextNumberField")}
                    rules={numberPreferenceValidationSchema.next_number}
                  >
                    <AntdInput placeholder={translator("employee.employeeRecord.modal.nextNumberPlaceholder")} />
                  </Item>
                </AntdCol>
              </AntdRow>
            )}
            <AntdRadio value={MANUAL}>{translator("employee.employeeRecord.modal.manualGenerateText")}</AntdRadio>
          </AntdFlex>
        </AntdRadio.Group>
      </AntdFlex>
    </AntdForm>
  );
};

export default EmployeeNumberModalBody;
