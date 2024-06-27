import React from "react";

import { AntdFlex, AntdForm, AntdInput } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

import { IGenderModalProps } from "@/features/Employees/EmployeesSettings/Masters/employee_masters";

const DesignationModalBody: React.FC<IGenderModalProps> = ({ formik }) => {
  return (
    <AntdFlex>
      <AntdForm onFinish={formik.handleSubmit}>
        <AntdForm.Item
          required
          label={translator("employeeMasters.designation.title")}
          validateStatus={formik.touched.designation && formik.errors.designation ? "error" : ""}
          help={formik.touched.designation && formik.errors.designation ? translator(formik.errors.designation) : ""}
        >
          <AntdInput
            name="designation"
            placeholder={translator("employeeMasters.designation.addPlacholder")}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.designation}
          />
        </AntdForm.Item>
      </AntdForm>
    </AntdFlex>
  );
};
export default DesignationModalBody;
