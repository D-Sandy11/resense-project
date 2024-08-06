import React from "react";

import { IEmployeeLoginModalBodyProps } from "@/features/Employees/EmployeeLogins/EmployeeLogins";

import { AntdFlex, AntdForm, AntdInput } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

import { emailRegExp } from "@/utils/constants/validateConstant";

const EmployeeLoginModalBody: React.FC<IEmployeeLoginModalBodyProps> = ({
  formName,
  form,
  handleOnSubmit,
  itemAttributes,
}) => {
  return (
    <AntdForm layout="vertical" form={form} name={formName} onFinish={handleOnSubmit}>
      <AntdFlex vertical={true}>
        <AntdFlex vertical={true} gap={12}>
          {/* Display the employee name */}
          <AntdForm.Item label={translator("employee.employeeLogin.employeeName")}>
            <AntdInput value={itemAttributes.display_name} disabled />
          </AntdForm.Item>

          {/* Display the employee number */}
          <AntdForm.Item label={translator("employee.employeeLogin.employeeNumber")}>
            <AntdInput value={itemAttributes.employee_number} disabled />
          </AntdForm.Item>

          {/* Display the educational unit if applicable */}
          {itemAttributes.educational_name && (
            <AntdForm.Item label={translator("employee.employeeLogin.educationalUnit")}>
              <AntdInput value={itemAttributes.educational_name} disabled />
            </AntdForm.Item>
          )}

          {/* Editable email field */}
          <AntdForm.Item
            label={translator("employee.employeeLogin.editableEmail")}
            initialValue={itemAttributes.personal_email}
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
