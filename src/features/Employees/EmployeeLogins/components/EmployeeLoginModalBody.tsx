import React from "react";
import { AntdFlex, AntdForm, AntdInput } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import { EmployeeLoginModalBodyProps } from "@/features/Employees/EmployeeLogins/EmployeeLogins";
import { emailRegExp } from "@/utils/constants/validateConstant";

const EmployeeLoginModalBody: React.FC<EmployeeLoginModalBodyProps> = ({
  formName,
  form,
  handleOnSubmit,
  emailValue,
}) => {
  return (
    <AntdForm
      layout="vertical"
      form={form}
      name={formName}
      onFinish={(values) => {
        handleOnSubmit(values);
      }}
    >
      <AntdFlex vertical={true}>
        <AntdFlex vertical={true} gap={12}>
          {/* Display the read-only email */}
          <AntdForm.Item label={translator("employee.employeeLogin.nonEditableEmail")}>
            <AntdInput value={emailValue} disabled />
          </AntdForm.Item>

          {/* Editable email field */}
          <AntdForm.Item
            label={translator("employee.employeeLogin.editableEmail")}
            name="editableEmail"
            rules={[
              { required: true, message: translator("employee.employeeLogin.placeholder.msg") },
              { pattern: emailRegExp, message: translator("employee.employeeLogin.invalidEmail") },
            ]}
          >
            <AntdInput placeholder={translator("employee.employeeLogin.placeholder.mail")} />
          </AntdForm.Item>
        </AntdFlex>
      </AntdFlex>
    </AntdForm>
  );
};

export default EmployeeLoginModalBody;
